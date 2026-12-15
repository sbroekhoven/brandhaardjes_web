# brandhaardjes_web

The Hugo site for [brandhaardjes.nl](https://brandhaardjes.nl/). The events are collected by
[brandhaardjes](https://github.com/sbroekhoven/brandhaardjes), which commits them to `main` of this
repository every half hour.

`main` holds the whole site:

```
hugo.toml, layouts/, assets/, i18n/, data/, static/   written by hand
content/*.md, content/updates/, content/plaatsen/, …  written by hand
content/events/, static/data/events.json              written by the collector, don't edit these
```

The collector only commits `content/events/` and `static/data/events.json`. To take an event off the
site, hide it with `brandhaardjes hide <slug>` on the server; a hand edit is overwritten by the next
run. Pull before you start working: the collector pushes up to 48 times a day. When you both push at
the same time, the collector rebases its commit on yours and pushes again.

## Building

Build from `main` on every push, so each update from the collector goes online, and also every few
hours: Hugo only moves an event from "upcoming" to "past" in a new build.

```bash
hugo --gc --minify
```

## Editing

- Pages: `content/over.md`, `gebruik.md`, `methode.md` and posts in `content/updates/`, each with an
  English translation in `*.en.md`.
- `data/sources.yaml` is the source-rating table on `/methode/`. Keep it in step with the `domains`
  and source ratings in the collector's configuration.
- `static/data/schema/v1.json` is the published schema of `events.json`. The collector repository
  has the same file in `schema/v1.json`; change both together.

## Local preview

With Hugo extended 0.168 or newer:

```bash
hugo server
```
