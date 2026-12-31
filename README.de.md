<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="images/dark_logo.png">
    <img src="images/logo.png" alt="Step Challenge Card" width="440">
  </picture>
</p>

<p align="center">
  <a href="https://hacs.xyz"><img src="https://img.shields.io/badge/HACS-Default-41BDF5.svg" alt="HACS"></a>
  <a href="https://github.com/M-Rapske/step-challenge-card/releases"><img src="https://img.shields.io/github/v/release/M-Rapske/step-challenge-card" alt="Release"></a>
  <a href="https://github.com/M-Rapske/step-challenge-card/actions/workflows/validate.yml"><img src="https://github.com/M-Rapske/step-challenge-card/actions/workflows/validate.yml/badge.svg" alt="Validate"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="MIT"></a>
</p>

**Deutsch** · [English](https://github.com/M-Rapske/step-challenge-card/blob/main/README.md)

# Step Challenge Card

Ein kleiner Schritte-Wettbewerb für alle, die die **Home-Assistant-App** nutzen: mit animiertem Rennen, Siegern und einer Auswertung bis zu 12 Monaten. Gemacht für die Integration **[Mobile App](https://www.home-assistant.io/integrations/mobile_app)**. Die Karte findet Personen und Schrittsensoren selbst.

> Inoffizielles Community-Projekt. Nicht mit Home Assistant verbunden und nicht von Home Assistant unterstützt.

![Rennen](images/de/rennen.gif)

![Übersicht](images/de/uebersicht.png)

![Analyse](images/de/analyse.png)

Alle Bilder zeigen erfundene Beispieldaten.

## Installation über HACS

[![In HACS öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=M-Rapske&repository=step-challenge-card&category=plugin)

1. **HACS** öffnen und nach **Step Challenge Card** suchen.
2. Den Eintrag öffnen und **Herunterladen** wählen.
3. Die Seite neu laden.

Noch nicht in der Suche? Lade die HACS-Daten neu oder füge `https://github.com/M-Rapske/step-challenge-card` unter **HACS → ⋮ → Benutzerdefinierte Repositories** mit Typ **Dashboard** hinzu.

Falls HACS die Ressource nicht selbst einträgt, füge sie unter **Einstellungen → Dashboards → ⋮ → Ressourcen** als **JavaScript-Modul** hinzu:

```text
/hacsfiles/step-challenge-card/step-challenge-card.js
```

### Ohne HACS

`step-challenge-card.js` nach `/config/www/` kopieren und `/local/step-challenge-card.js` als **JavaScript-Modul** eintragen. Wer später zu HACS wechselt, entfernt diesen Eintrag, sonst kann die alte Version aktiv bleiben.

## Voraussetzungen

- Home Assistant 2024.8 oder neuer
- Die Home-Assistant-App auf dem Handy oder der Uhr aller, die mitmachen
- Ein eingeschalteter Schrittsensor in der App: **Einstellungen → Companion App → Sensoren** (Android: **Sensoren verwalten**)
- Empfohlen: eine Person in Home Assistant, der das Handy als Gerätetracker zugeordnet ist. Dann übernimmt die Karte Name und Bild der Person.
- Für Verlauf und Analyse muss der Recorder die Schrittsensoren aufzeichnen (Standard).

## Funktionen

- **Rennen:** Alle laufen auf ihrer eigenen Bahn, mit Fußspuren, Platzierung und Entfernung. Die Taste spielt das Rennen des Zeitraums noch einmal ab.
- **Zeiträume:** heute, gestern, diese Woche, dieser Monat, dieses Jahr
- **Das fällt auf:** Kopf-an-Kopf-Rennen, Tagesziel geschafft, neuer Bestwert, Serie am Ziel, noch keine Schritte gemeldet
- **Bisherige Sieger:** gestern, letzte Woche, letzter Monat
- **Ein- und ausblenden:** Das Auge nimmt jemanden aus dem Rennen oder holt ihn zurück. Die Auswahl wird bei deinem Home-Assistant-Benutzer gespeichert und gilt auf allen deinen Geräten.
- **Abschnitte einklappen:** Ein Tipp auf die Überschrift klappt einen Abschnitt ein und spart Platz. Auch das wird bei deinem Home-Assistant-Benutzer gespeichert.
- **Nur aktive Sensoren:** Ein Gerät macht nur mit, wenn sein Schrittsensor eingeschaltet ist und lesbare Werte liefert. Alle anderen stehen mit Grund in einer eingeklappten Liste.
- **Analyse:** Schritte pro Tag, Abstand zur Spitze, Vergleichstabelle, Wochentage, Monatssieger und Rekorde für 7 Tage, 30 Tage oder 12 Monate
- Hell und dunkel, grafischer Editor, Kilometer oder Meilen
- Deutsch, Englisch, Niederländisch, Französisch, Italienisch, Spanisch und Polnisch, je nach Sprache im Home-Assistant-Profil. Andere Sprachen sehen Englisch.

## Konfiguration

```yaml
type: custom:step-challenge-card
```

| Option | Standard | Bedeutung |
|---|---|---|
| `title` | `Schritte-Wettbewerb` | Überschrift |
| `view` | `overview` | Startansicht: `overview` oder `analysis` |
| `period` | `today` | Zeitraum beim Start: `today`, `yesterday`, `week`, `month` oder `year` |
| `goal` | `10000` | Tagesziel pro Person in Schritten |
| `stride` | `70` | Schrittlänge in cm für die geschätzte Entfernung |
| `exclude` | – | Liste von Personen oder Schrittsensoren, die nie mitmachen |
| `show_inactive` | `true` | Geräte ohne aktiven Schrittsensor auflisten |

### Verwendete Sensoren

| Gerät | Sensor | Zählt |
|---|---|---|
| iPhone | Steps | seit Mitternacht |
| Android | Tägliche Schritte (Health Connect) | seit Mitternacht |
| Android | Schrittsensor | seit dem letzten Neustart des Handys |
| Wear OS | Tägliche Schritte | seit Mitternacht |

## Gut zu wissen

- **Mehrere Geräte pro Person:** Es zählt das Gerät mit den meisten Schritten des Tages. Handy und Uhr werden nie addiert, weil beide dieselben Schritte zählen.
- **Aktualität:** Die App entscheidet, wann sie neue Schritte sendet. Beim iPhone kann das im Hintergrund dauern. Meist hilft es, die App zu öffnen.
- **Stille Geräte:** Nach mehr als 7 Tagen ohne neue Schritte macht ein Gerät nicht mehr mit.
- **Android:** Health Connect ist genauer als der Schrittsensor, der nur erfasst, was die App gerade meldet. Sind beide an, zählt der höhere Wert des Tages.
- **Entfernung** ist aus Schritten und Schrittlänge geschätzt. Sie ist für alle gleich, damit das Rennen fair bleibt.
- **Analyse** nutzt nur ganze Tage bis gestern. Bei den Monatssiegern zählt der laufende Monat mit.
- **Lange Zeiträume** nutzen die Langzeitstatistik von Home Assistant. Sie beginnt, sobald der Sensor eingeschaltet ist. Hat ein Sensor keine Statistik, gibt es nur die Tage, die der Recorder noch aufbewahrt.
- **Privatsphäre:** Wer das Dashboard sieht, sieht die Schritte aller Teilnehmer. Frag vorher, ob das in Ordnung ist.

## Vorschau ohne Home Assistant

`index.html` zeigt die Karte mit simulierten Daten (`python3 -m http.server`).

## Übersetzungen

Alle Texte stehen in `TEXT` in `step-challenge-card.js`. Deutsch ist das Original, Englisch wird mitgepflegt. Die übrigen Sprachen wurden mit KI-Hilfe übersetzt. Verbesserungen sind willkommen.

## Lizenz

[MIT](LICENSE)
