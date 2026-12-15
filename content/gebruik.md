---
title: Hoe gebruik je Brandhaardjes?
description: Uitleg over de kaart, de filters, de tijdlijn en de RSS-feeds van Brandhaardjes.
---

## De kaart

Elke gebeurtenis met een bekende plek staat als gekleurd rondje op de kaart; de kleur en het pictogram geven de soort aan. Liggen er veel gebeurtenissen dicht bij elkaar, dan worden ze samengevoegd tot een getal: zoom in of klik erop. Klik op een rondje voor een korte samenvatting en een link naar de pagina van de gebeurtenis.

Scrollen in de kaart werkt pas als je erin klikt, zodat je gewoon langs de pagina kunt scrollen.

## Filters

- **Soort**: vink soorten aan of uit, bijvoorbeeld alleen *Rellen* en *Blokkades*.
- **Periode**: standaard zie je de afgelopen en komende week. Kies *Vanaf vandaag* voor alles wat nog komt, of *Alles* voor het archief.
- **Provincie** en **Zoeken** (op titel, plaats of samenvatting).

De filters staan in het adres van de pagina, dus je kunt een gefilterde kaart delen of als bladwijzer bewaren.

## Tijdlijn

Onder de kaart staan dezelfde gebeurtenissen per dag. Met 📍 spring je naar de gebeurtenis op de kaart.

## RSS-feeds

Volg nieuwe gebeurtenissen in je feedlezer:

- [Alle gebeurtenissen](/index.xml)
- Per soort, bijvoorbeeld [demonstraties](/soorten/demonstratie/index.xml) of [rellen](/soorten/rellen/index.xml)
- Per provincie, bijvoorbeeld [Zuid-Holland](/provincies/zuid-holland/index.xml)
- Per plaats, bijvoorbeeld [Amsterdam](/plaatsen/amsterdam/index.xml)

Op elke overzichtspagina van een soort, provincie of plaats staat de link naar de bijbehorende feed. De feeds sorteren op het moment dat een gebeurtenis gevonden werd, niet op de datum van de gebeurtenis zelf.

## Data

Voor eigen kaarten of analyses: [`/data/events.json`](/data/events.json) bevat alle gebeurtenissen met kenmerk, titel, samenvatting, soort, tijden, plaats, provincie, coördinaten en de beoordeling (Admiraliteitscode, verstoringsniveau, locatienauwkeurigheid, gerelateerde gebeurtenissen). Het [JSON-schema](/data/schema/v1.json) beschrijft elk veld; de [Methode](/methode/) legt uit hoe de beoordeling werkt.
