---
title: Brandhaardjes als OSINT-bron
date: 2026-11-02
description: Hoe je Brandhaardjes gebruikt voor open-source onderzoek naar demonstraties en ordeverstoringen, met bronbeoordeling, verstoringsniveau en gekoppelde gebeurtenissen.
---

Brandhaardjes begon als een kaart van wat er broeit in Nederland. Met deze versie wordt het ook een **OSINT-bron**: elke gebeurtenis heeft nu een bronbeoordeling, een verstoringsniveau, een vaste plek in een reeks of campagne, en alles staat als gedocumenteerde data online. Hieronder lees je wat er nieuw is en hoe je het gebruikt.

## Voor wie?

Voor iedereen die openbare informatie over demonstraties en ordeverstoringen wil wegen in plaats van alleen lezen:

- **Journalisten** die snel willen zien wat er eerder op een plek gebeurde en welke bronnen erover schreven.
- **Onderzoekers** die protestgolven en campagnes over tijd en regio volgen.
- **Gemeenten, evenementenorganisatoren en beveiligers** die willen weten wat er aangekondigd is rond een locatie en datum.
- **Maatschappelijke organisaties** die hun eigen acties terug willen zien zoals anderen ze zien.

## Wat is er nieuw?

- **Admiraliteitscode.** Elke gebeurtenis krijgt een letter voor de betrouwbaarheid van de beste bron (A tot F) en een cijfer voor hoe goed ze bevestigd is (1 tot 6). Een aankondiging in een actie-agenda is meestal *C3*; een rel die NOS en de politie allebei melden, wordt *A1*.
- **Verstoringsniveau.** Laag, midden of hoog, met erbij of het *verwacht* is (alleen aangekondigd) of *gemeld* (iemand schreef er achteraf over). Het niveau volgt uit concrete signalen, zoals aanhoudingen, ME-inzet of een noodverordening, en **nooit** uit het onderwerp van een protest.
- **Locatienauwkeurigheid.** Een punt op de kaart kan een exact adres zijn of alleen het midden van een stad. Dat laatste heeft nu een gestippelde rand.
- **Gekoppelde gebeurtenissen.** Wekelijkse wakes worden een *reeks* met een eigen pagina; acties op dezelfde dag in verschillende steden een *campagne*; rellen na een demonstratie een *escalatie*.
- **Optocht** als eigen soort, en een scherpere definitie van rellen: alleen bij bevestigd geweld of vernielingen.
- **Archief en kenmerken.** Elke gebeurtenis heeft een vast kenmerk, zoals `BH-2026-000123`, en van nieuwsbronnen wordt een kopie bewaard in het Internet Archive.
- **Nieuwe bron:** [Activisme Agenda](https://activismeagenda.nl/events/), met een lage beoordeling (D) zolang niet duidelijk is wie hem beheert.

## Drie voorbeelden

*De voorbeelden hieronder zijn verzonnen; ze laten zien hoe je de beoordeling leest.*

**1. Een gebeurtenis lezen.** Je ziet *"Boerenprotest op de A12 bij Den Haag · B2 · midden (gemeld)"*. Dat betekent: de beste bron is een nieuwsredactie (B), er zijn minstens twee onafhankelijke bronnen of één sterke (2), en achteraf meldde een bron een wegblokkade en aanhoudingen (midden, gemeld). Klik de bronnen open: bij een hoge code kan het nog steeds om één ANP-bericht gaan dat vijf sites overnamen.

**2. Een regio bekijken.** Open de pagina van een provincie, zet de periode op *Afgelopen 30 dagen* en het verstoringsniveau op *Alleen hoog*. Je houdt de paar gebeurtenissen over waarbij een bron geweld, vernielingen of een noodverordening meldde. Zet de geloofwaardigheid op *Minstens waarschijnlijk waar* om gebeurtenissen met maar één zwakke bron weg te filteren. De filters staan in de link, dus je kunt de selectie delen.

**3. De data in je eigen tooling.** Alle gebeurtenissen staan in [`/data/events.json`](/data/events.json), met een [JSON-schema](/data/schema/v1.json) dat elk veld beschrijft. Een voorbeeld met `jq`:

```bash
curl -s https://brandhaardjes.nl/data/events.json \
  | jq '.events[] | select(.disruption == "hoog" and .credibility <= 2) | {id, start, place, code}'
```

Liever een feed? Er zijn RSS-feeds voor alles, per soort, per provincie, per plaats en per reeks.

## Hoe de beoordeling werkt

De regels staan volledig op de pagina [Methode](/methode/). Kort: elke bron heeft een vaste letter, de geloofwaardigheid volgt uit het aantal onafhankelijke bronnen en hun letters, en het verstoringsniveau begint bij de soort gebeurtenis en gaat omhoog door signalen die een bron uitdrukkelijk noemt. Het taalmodel dat nieuwsberichten leest, haalt alleen die feiten uit de tekst; de scores rekent het programma zelf uit.

## Waar je op moet letten

- **Dekking is niet gelijk verdeeld.** Meer stippen in een stad betekent niet per se meer acties, maar soms alleen een actievere agenda of omroep.
- **Media-aandacht is geen incidentfrequentie.**
- **Een demonstratie is geen dreiging.** Brandhaardjes gaat over gebeurtenissen en hun effect op de openbare orde, niet over wie er demonstreert of waarvoor. Er worden geen personen gevolgd of geprofileerd.
- **De bron is leidend.** Samenvattingen zijn automatisch geschreven; lees bij twijfel het originele bericht of de archiefkopie.
