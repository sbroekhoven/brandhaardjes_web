// Map, filters and timeline on the home page and the province, place and series pages. The
// server-rendered timeline stays when this fails.
(function () {
  'use strict';

  const DAY = 24 * 60 * 60 * 1000;
  const cfg = JSON.parse(document.getElementById('bh-config').textContent);
  const form = document.getElementById('filters');
  const list = document.getElementById('timeline-list');
  const count = document.getElementById('count');
  const mapEl = document.getElementById('map');

  let events = [];
  let map, cluster;
  const markers = new Map(); // slug -> marker

  const dateFmt = new Intl.DateTimeFormat(cfg.locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Amsterdam' });
  const shortDateFmt = new Intl.DateTimeFormat(cfg.locale, { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Europe/Amsterdam' });
  const timeFmt = new Intl.DateTimeFormat(cfg.locale, { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Amsterdam' });
  const dayKeyFmt = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Europe/Amsterdam' });

  const el = (tag, attrs, ...children) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === 'style') n.style.cssText = v;
      else n.setAttribute(k, v);
    }
    for (const c of children) if (c != null) n.append(c);
    return n;
  };

  const startOfToday = () => new Date(dayKeyFmt.format(new Date()) + 'T00:00:00');
  const eventURL = (e) => cfg.eventsBase + e.slug + '/';
  const t = (e, field) => (e[field] && (e[field][cfg.lang] || e[field].nl)) || '';
  const fixedProvincie = cfg.provincie || ''; // set on a province page
  const fixedPlaats = cfg.plaats || ''; // set on a place page
  const fixedSeries = cfg.series || ''; // set on a series page
  const LEVEL = { laag: 0, midden: 1, hoog: 2 };
  const approx = (e) => e.precision === 'plaats' || e.precision === 'gemeente';
  const methodLink = (anchor, text, cls) => el('a', { href: cfg.method + '#' + anchor, class: cls }, text);
  const defaultPeriod = cfg.defaultPeriod || 'week';

  // --- filter state, kept in the URL hash so links can be shared -------------------------------

  function readState() {
    const p = new URLSearchParams(location.hash.slice(1));
    return {
      types: p.has('type') ? p.get('type').split(',').filter(Boolean) : Object.keys(cfg.types),
      period: p.get('period') || defaultPeriod,
      provincie: fixedProvincie || p.get('provincie') || '',
      level: p.get('level') || '',
      cred: p.get('cred') || '',
      cancelled: p.get('cancelled') !== '0',
      q: p.get('q') || '',
    };
  }

  function writeState(s) {
    const p = new URLSearchParams();
    if (s.types.length !== Object.keys(cfg.types).length) p.set('type', s.types.join(','));
    if (s.period !== defaultPeriod) p.set('period', s.period);
    if (s.provincie && !fixedProvincie) p.set('provincie', s.provincie);
    if (s.level) p.set('level', s.level);
    if (s.cred) p.set('cred', s.cred);
    if (!s.cancelled) p.set('cancelled', '0');
    if (s.q) p.set('q', s.q);
    const hash = p.toString();
    history.replaceState(null, '', hash ? '#' + hash : location.pathname + location.search);
  }

  function stateToForm(s) {
    form.querySelectorAll('input[name=type]').forEach((c) => { c.checked = s.types.includes(c.value); });
    form.period.value = s.period;
    if (form.provincie) form.provincie.value = s.provincie;
    form.level.value = s.level;
    form.cred.value = s.cred;
    form.cancelled.checked = s.cancelled;
    form.q.value = s.q;
  }

  function formToState() {
    return {
      types: [...form.querySelectorAll('input[name=type]:checked')].map((c) => c.value),
      period: form.period.value,
      provincie: fixedProvincie || (form.provincie ? form.provincie.value : ''),
      level: form.level.value,
      cred: form.cred.value,
      cancelled: form.cancelled.checked,
      q: form.q.value.trim(),
    };
  }

  function inPeriod(e, period) {
    const today = startOfToday().getTime();
    const start = new Date(e.start).getTime();
    const end = e.end ? new Date(e.end).getTime() : start;
    switch (period) {
      case 'upcoming': return end >= today;
      case 'today': return end >= today && start < today + DAY;
      case 'week': return end >= today - 7 * DAY && start < today + 8 * DAY;
      case 'past30': return start >= today - 30 * DAY && start < today + DAY;
      default: return true;
    }
  }

  // A reference such as BH-2026-000123 finds that event, whatever the other filters say
  const idRe = /^bh-(s-)?\d{4}-\d+$/;

  function filtered(s) {
    const q = s.q.toLowerCase();
    if (idRe.test(q)) {
      return events.filter((e) => (e.id || '').toLowerCase() === q || (e.series && e.series.id.toLowerCase() === q));
    }
    return events.filter((e) =>
      s.types.includes(e.type) &&
      (!s.provincie || e.provincie === s.provincie) &&
      (!fixedPlaats || e.place === fixedPlaats) &&
      (!fixedSeries || (e.series && e.series.id === fixedSeries)) &&
      (!s.level || (LEVEL[e.disruption] || 0) >= LEVEL[s.level]) &&
      (!s.cred || (e.credibility || 6) <= Number(s.cred)) &&
      (s.cancelled || !e.cancelled) &&
      inPeriod(e, s.period) &&
      (!q || (t(e, 'title') + ' ' + (e.place || '') + ' ' + t(e, 'summary') + ' ' + (e.id || '')).toLowerCase().includes(q)));
  }

  // --- map --------------------------------------------------------------------------------------

  // The fill is the type; the ring is the disruption level, dashed when the spot is only the centre of
  // the town; cancelled events are grey
  function icon(e) {
    const ty = cfg.types[e.type] || cfg.types.overig;
    const cls = ['bh-marker', 'level-' + (e.disruption || 'laag')];
    if (approx(e)) cls.push('approx');
    if (e.cancelled) cls.push('cancelled');
    return L.divIcon({
      className: cls.join(' '),
      html: '<span style="--badge:' + ty.color + '">' + ty.icon + '</span>',
      iconSize: [30, 30],
      iconAnchor: [15, 15],
      popupAnchor: [0, -14],
    });
  }

  function badges(e) {
    const out = [];
    if (e.code) {
      out.push(methodLink('reliability', e.code, 'code-badge cred-' + e.credibility));
      out[0].title = cfg.text.code + ': ' + (cfg.text.reliability[e.reliability] || '') + ', ' + (cfg.text.credibility[e.credibility] || '');
    }
    if (e.disruption && e.disruption !== 'laag') {
      const b = methodLink('disruption', cfg.text.levels[e.disruption], 'level level-' + e.disruption);
      b.title = cfg.text.disruption + ' (' + (cfg.text.basis[e.disruptionBasis] || '') + ')';
      out.push(b);
    }
    if (e.cancelled) out.push(el('span', { class: 'status status-cancelled' }, cfg.text.cancelled));
    return out;
  }

  function popup(e) {
    const div = el('div', { class: 'bh-popup' + (e.cancelled ? ' is-cancelled' : '') },
      el('strong', {}, el('a', { href: eventURL(e) }, t(e, 'title'))),
      el('br'),
      el('small', {}, shortDateFmt.format(new Date(e.start)) + ' ' + whenText(e) + (e.place ? ' · ' + e.place : '')));
    if (e.id) div.append(el('br'), el('small', { class: 'event-id' }, e.id));
    const b = badges(e);
    if (b.length || approx(e)) {
      const line = el('p', { class: 'bh-popup-badges' });
      b.forEach((x) => line.append(x, ' '));
      if (approx(e)) line.append(methodLink('location', cfg.text.approx, 'approx-note'));
      div.append(line);
    }
    const summary = t(e, 'summary');
    if (summary) div.append(el('p', {}, summary.length > 200 ? summary.slice(0, 200) + '…' : summary));
    return div;
  }

  function initMap() {
    mapEl.textContent = '';
    map = L.map(mapEl, { minZoom: 6, maxBounds: [[49.5, 1.5], [54.5, 9.5]], scrollWheelZoom: false })
      .setView(cfg.center || [52.2, 5.3], cfg.zoom || 7);
    L.tileLayer(cfg.tiles, { maxZoom: 19, attribution: cfg.attribution }).addTo(map);
    cluster = L.markerClusterGroup({ showCoverageOnHover: false, maxClusterRadius: 40 });
    map.addLayer(cluster);
    map.on('focus', () => map.scrollWheelZoom.enable());
    map.on('blur', () => map.scrollWheelZoom.disable());
  }

  function updateMap(shown) {
    if (!map) return;
    cluster.clearLayers();
    markers.clear();
    const layers = [];
    for (const e of shown) {
      if (!e.lat && !e.lon) continue;
      const m = L.marker([e.lat, e.lon], { icon: icon(e), title: t(e, 'title'), alt: t(e, 'title') });
      m.bindPopup(() => popup(e));
      markers.set(e.slug, m);
      layers.push(m);
    }
    cluster.addLayers(layers);
    // A province or place page without a fixed view zooms to its events
    if ((fixedProvincie || fixedPlaats || fixedSeries) && !cfg.center && layers.length) {
      map.fitBounds(cluster.getBounds(), { maxZoom: 12, padding: [30, 30] });
    }
  }

  function showOnMap(slug) {
    const m = markers.get(slug);
    if (!m) return;
    mapEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    cluster.zoomToShowLayer(m, () => m.openPopup());
  }

  // --- timeline ---------------------------------------------------------------------------------

  function whenText(e) {
    const start = new Date(e.start);
    return e.allDay ? cfg.text.allDay : timeFmt.format(start);
  }

  function dayLabel(key) {
    const today = dayKeyFmt.format(new Date());
    const tomorrow = dayKeyFmt.format(new Date(Date.now() + DAY));
    const label = dateFmt.format(new Date(key + 'T12:00:00'));
    if (key === today) return cfg.text.today + ' · ' + label;
    if (key === tomorrow) return cfg.text.tomorrow + ' · ' + label;
    return label;
  }

  function renderTimeline(shown, period) {
    list.textContent = '';
    if (!shown.length) {
      list.append(el('p', {}, cfg.text.noResults));
      return;
    }
    // Upcoming periods read forwards; looking back reads newest first
    const sorted = [...shown].sort((a, b) => a.start.localeCompare(b.start));
    if (period === 'past30' || period === 'all') sorted.reverse();
    let day = null, ul = null;
    for (const e of sorted.slice(0, 400)) {
      const key = dayKeyFmt.format(new Date(e.start));
      if (key !== day) {
        day = key;
        ul = el('ul', { class: 'events' });
        list.append(el('section', { class: 'day' },
          el('h3', { class: 'day-heading' }, el('time', { datetime: key }, dayLabel(key))), ul));
      }
      const ty = cfg.types[e.type] || cfg.types.overig;
      const li = el('li', { class: 'event-item' + (e.cancelled ? ' is-cancelled' : '') },
        el('span', { class: 'event-time' }, whenText(e)),
        el('span', { class: 'badge', style: '--badge:' + ty.color }, el('span', { 'aria-hidden': 'true' }, ty.icon), ' ' + (cfg.labels[e.type] || e.type)),
        ' ',
        el('a', { href: eventURL(e), class: 'event-title' }, t(e, 'title')),
        e.place ? el('small', { class: 'event-place' }, ' ' + e.place) : null);
      for (const b of badges(e)) li.append(' ', b);
      if (e.id) li.append(' ', el('small', { class: 'event-id' }, e.id));
      if (e.lat || e.lon) {
        const b = el('button', { type: 'button', class: 'pin', title: cfg.text.showOnMap, 'aria-label': cfg.text.showOnMap + ': ' + t(e, 'title') }, '📍');
        b.addEventListener('click', () => showOnMap(e.slug));
        li.append(' ', b);
      }
      ul.append(li);
    }
  }

  function render() {
    const s = formToState();
    writeState(s);
    const shown = filtered(s);
    const noMap = shown.filter((e) => !e.lat && !e.lon).length;
    count.textContent = (shown.length === 1 ? cfg.text.countOne : cfg.text.countOther.replace('%d', shown.length)) +
      (noMap ? ' ' + cfg.text.noMap.replace('%d', noMap) : '');
    updateMap(shown);
    renderTimeline(shown, s.period);
  }

  // --- start --------------------------------------------------------------------------------------

  async function start() {
    const state = readState();
    stateToForm(state);
    // On small screens the filters start folded, unless a shared link carries filters
    const details = form.closest('details');
    if (details && matchMedia('(max-width: 991px)').matches && !location.hash) details.open = false;
    try {
      const resp = await fetch(cfg.data, { cache: 'no-cache' });
      if (!resp.ok) throw new Error(resp.status);
      const data = await resp.json();
      events = Array.isArray(data) ? data : data.events; // version 1 wraps the list
    } catch (err) {
      mapEl.textContent = '';
      console.error('events.json', err);
      return;
    }
    if (window.L && L.markerClusterGroup) initMap();
    render();
    let timer;
    form.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(render, 150); });
    form.addEventListener('reset', () => setTimeout(() => { form.period.value = defaultPeriod; render(); }));
    window.addEventListener('hashchange', () => { stateToForm(readState()); render(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
