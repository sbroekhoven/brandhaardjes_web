---
title: Brandhaardjes as an OSINT source
slug: brandhaardjes-as-an-osint-source
date: 2026-11-02
description: How to use Brandhaardjes for open-source research into protests and public disorder, with source grading, disruption level and linked events.
---

Brandhaardjes started as a map of what is brewing in the Netherlands. With this version it also becomes an **OSINT source**: every event now has a source grade, a disruption level, a place in a series or campaign, and everything is online as documented data. Here is what is new and how to use it.

## Who is it for?

For anyone who wants to weigh public information about protests and public disorder rather than just read it:

- **Journalists** who want to see quickly what happened at a spot before and which sources wrote about it.
- **Researchers** following protest waves and campaigns across time and region.
- **Municipalities, event organisers and security staff** who want to know what is announced around a location and date.
- **Civil society organisations** who want to see their own actions the way others see them.

## What is new?

- **Admiralty code.** Every event gets a letter for the reliability of its best source (A to F) and a number for how well it is confirmed (1 to 6). An announcement in an action agenda is usually *C3*; a riot reported by both NOS and the police becomes *A1*.
- **Disruption level.** Low, medium or high, with whether it is *expected* (only announced) or *reported* (someone wrote about it afterwards). The level follows from concrete signals, such as arrests, riot police or an emergency order, and **never** from the cause of a protest.
- **Location precision.** A point on the map can be an exact address or just the centre of a town. The latter now has a dashed ring.
- **Linked events.** Weekly vigils become a *series* with their own page; actions on the same day in different cities a *campaign*; riots after a demonstration an *escalation*.
- **March** as a type of its own, and a sharper definition of riots: only with confirmed violence or vandalism.
- **Archive and references.** Every event has a fixed reference, such as `BH-2026-000123`, and a copy of news sources is kept in the Internet Archive.
- **New source:** [Activisme Agenda](https://activismeagenda.nl/events/), with a low grade (D) as long as it is unclear who runs it.

## Three examples

*The examples below are made up; they show how to read the assessment.*

**1. Reading an event.** You see *"Farmers' protest on the A12 near The Hague · B2 · medium (reported)"*. That means: the best source is a newsroom (B), there are at least two independent sources or one strong one (2), and afterwards a source reported a road blockade and arrests (medium, reported). Open the sources: even with a high grade it can still be one ANP report copied by five sites.

**2. Looking at a region.** Open a province page, set the period to *Past 30 days* and the disruption level to *High only*. You are left with the few events where a source reported violence, vandalism or an emergency order. Set credibility to *At least probably true* to filter out events with only one weak source. The filters are in the link, so you can share the selection.

**3. The data in your own tooling.** All events are in [`/data/events.json`](/data/events.json), with a [JSON schema](/data/schema/v1.json) describing every field. An example with `jq`:

```bash
curl -s https://brandhaardjes.nl/data/events.json \
  | jq '.events[] | select(.disruption == "hoog" and .credibility <= 2) | {id, start, place, code}'
```

Prefer a feed? There are RSS feeds for everything, per type, per province, per place and per series.

## How the grading works

The rules are on the [Method](/en/method/) page in full. In short: every source has a fixed letter, credibility follows from the number of independent sources and their letters, and the disruption level starts from the event type and goes up with signals a source names explicitly. The language model that reads news reports only takes those facts out of the text; the program works out the grades itself.

## What to keep in mind

- **Coverage is uneven.** More dots in a city does not necessarily mean more actions, sometimes just a more active agenda or broadcaster.
- **Media attention is not incident frequency.**
- **A demonstration is not a threat.** Brandhaardjes is about events and their effect on public order, not about who protests or why. No people are followed or profiled.
- **The source is what counts.** Summaries are written automatically; when in doubt, read the original report or its archived copy.
