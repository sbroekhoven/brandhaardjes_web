// Small map on an event page
document.addEventListener('DOMContentLoaded', () => {
  const el = document.getElementById('event-map');
  if (!el || !window.L) return;
  const at = [parseFloat(el.dataset.lat), parseFloat(el.dataset.lon)];
  const map = L.map(el, { scrollWheelZoom: false }).setView(at, 14);
  L.tileLayer(el.dataset.tiles, { maxZoom: 19, attribution: el.dataset.attribution }).addTo(map);
  L.marker(at).addTo(map);
});
