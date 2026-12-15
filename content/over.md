---
title: Over Brandhaardjes
description: Wat Brandhaardjes is, waar de gegevens vandaan komen en hoe ze verwerkt worden.
---

Brandhaardjes houdt bij wat er broeit in Nederland: **demonstraties, rellen, blokkades, bezettingen, stakingen met acties op straat, wakes en herdenkingen**, en **bezoeken van prominente buitenlanders** die vaak protest of extra beveiliging opleveren. Alles staat op een kaart, op een tijdlijn en in RSS-feeds.

## Waar komen de gegevens vandaan?

- **Protestagenda's**: aangekondigde acties van [watkanikdoen.nl](https://watkanikdoen.nl/acties), de [agenda van The Rights Forum](https://rightsforum.org/agenda/) en de [Activisme Agenda](https://activismeagenda.nl/events/).
- **Nieuws**: de RSS-feeds van landelijke media (NOS, NU.nl, RTL Nieuws, AD, de Volkskrant, Trouw, NRC, Het Parool), regionale omroepen en de Engelstalige DutchNews.nl en NL Times.
- **Officiële bekendmakingen**: noodverordeningen, noodbevelen en veiligheidsrisicogebieden die gemeenten publiceren in het [Gemeenteblad](https://www.officielebekendmakingen.nl).
- **Zoekopdrachten**: Google Alerts en Brave Search als extra vangnet.

Elk half uur haalt een programma nieuwe berichten op. Nieuwsberichten met trefwoorden als *demonstratie*, *rellen* of *staatsbezoek* worden door een taalmodel (Claude) gelezen. Dat bepaalt of het om een concrete gebeurtenis in Nederland gaat, en zo ja: wat, waar en wanneer. Het schrijft er ook een korte, neutrale samenvatting bij in het Nederlands en Engels. De plaats wordt op de kaart gezet met de [PDOK Locatieserver](https://www.pdok.nl/introductie/-/article/pdok-locatieserver) van het Kadaster. Meerdere berichten over dezelfde gebeurtenis worden samengevoegd. Elke gebeurtenis krijgt een beoordeling van de bronnen (de Admiraliteitscode) en een verstoringsniveau; hoe dat gaat, staat op de pagina [Methode](/methode/).

## Belangrijk om te weten

- Alles gaat **automatisch** en kan fouten bevatten: een verkeerde plaats, datum of soort. Controleer altijd de bron; elke gebeurtenis linkt naar de berichten waarop ze gebaseerd is.
- Brandhaardjes **neemt geen artikelen over**, alleen een eigen samenvatting en een link.
- Namen van privépersonen worden niet genoemd.
- Brandhaardjes kiest geen kant. Een vermelding is geen oproep om ergens heen te gaan, en geen oordeel over een actie.

## Gegevens hergebruiken

Alle gebeurtenissen staan als JSON in [`/data/events.json`](/data/events.json), en er zijn [RSS-feeds](/index.xml) voor alles, per soort, per provincie en per plaats. Zie ook [Hoe gebruik je Brandhaardjes?](/gebruik/).

De kaart komt van [OpenStreetMap](https://www.openstreetmap.org/copyright), gemaakt door vrijwilligers. De site is gemaakt met [Hugo](https://gohugo.io), [Pico CSS](https://picocss.com) en [Leaflet](https://leafletjs.com).

## Wie maakt Brandhaardjes?

Brandhaardjes is een project van [suspiciousbytes.com](https://suspiciousbytes.com).
