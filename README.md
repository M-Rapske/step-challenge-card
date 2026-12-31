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

[Deutsch](https://github.com/M-Rapske/step-challenge-card/blob/main/README.de.md) · **English**

# Step Challenge Card

A small step challenge for everyone who uses the **Home Assistant app**: an animated race, winners and an analysis of up to 12 months. Made for the **[Mobile App](https://www.home-assistant.io/integrations/mobile_app)** integration. The card finds people and steps sensors by itself.

> Unofficial community project, not affiliated with or endorsed by Home Assistant.

![Race](images/en/race.gif)

![Overview](images/en/overview.png)

![Analysis](images/en/analysis.png)

All images show made-up sample data.

## Installation with HACS

[![Open in HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=M-Rapske&repository=step-challenge-card&category=plugin)

1. Open **HACS** and search for **Step Challenge Card**.
2. Open the entry and select **Download**.
3. Reload the page.

Not in the search results yet? Reload the HACS data, or add `https://github.com/M-Rapske/step-challenge-card` under **HACS → ⋮ → Custom repositories** with type **Dashboard**.

If HACS does not register the resource itself, add it under **Settings → Dashboards → ⋮ → Resources** as a **JavaScript module**:

```text
/hacsfiles/step-challenge-card/step-challenge-card.js
```

### Without HACS

Copy `step-challenge-card.js` to `/config/www/` and add `/local/step-challenge-card.js` as a **JavaScript module**. If you switch to HACS later, remove that entry. Otherwise the old version may stay active.

## Requirements

- Home Assistant 2024.8 or later
- The Home Assistant app on the phone or watch of everyone who takes part
- A steps sensor turned on in the app: **Settings → Companion app → Sensors** (Android: **Manage sensors**)
- Recommended: a person in Home Assistant with the device tracker of the phone. The card then uses the name and picture of the person.
- For history and analysis the recorder must record the steps sensors (default).

## Features

- **Race:** everyone walks along their own track, with footprints, ranking and distance. The button replays the race of the period.
- **Periods:** today, yesterday, this week, this month, this year
- **Worth a look:** neck and neck, daily goal reached, personal best, goal streak, no steps reported yet
- **Previous winners:** yesterday, last week, last month
- **Show and hide:** tap the eye to take someone out of the race or put them back. The choice is stored in your Home Assistant user, so it applies on all your devices.
- **Collapsible sections:** tap a heading to fold a section and save space. This is stored in your Home Assistant user as well.
- **Only active sensors:** devices only take part if their steps sensor is turned on and delivers readable values. All others are listed in a collapsed list with the reason.
- **Analysis:** steps per day, distance to the lead, comparison table, weekdays, monthly winners and records for 7 days, 30 days or 12 months
- Light and dark, visual editor, kilometres or miles
- English, German, Dutch, French, Italian, Spanish and Polish, following the language of your Home Assistant profile. Other languages see English.

## Configuration

```yaml
type: custom:step-challenge-card
```

| Option | Default | Meaning |
|---|---|---|
| `title` | `Step challenge` | Heading |
| `view` | `overview` | Start view: `overview` or `analysis` |
| `period` | `today` | Period at start: `today`, `yesterday`, `week`, `month` or `year` |
| `goal` | `10000` | Daily goal per person in steps |
| `stride` | `70` | Stride length in cm for the estimated distance |
| `exclude` | – | List of people or steps sensors that never take part |
| `show_inactive` | `true` | List devices without an active steps sensor |

### Sensors used

| Device | Sensor | Counts |
|---|---|---|
| iPhone | Steps | since midnight |
| Android | Daily steps (Health Connect) | since midnight |
| Android | Steps sensor | since the last restart of the phone |
| Wear OS | Daily steps | since midnight |

## Good to know

- **Several devices per person:** the device with the most steps of the day counts. The card never adds up phone and watch, because both count the same steps.
- **How up to date:** the app decides when it sends new steps. On the iPhone this can take a while in the background. Opening the app usually helps.
- **Silent devices:** after more than 7 days without new steps a device no longer takes part.
- **Android:** Health Connect is more accurate than the steps sensor, which only sees what arrives while the app is reporting. If both are on, the higher value of the day counts.
- **Distance** is estimated from steps and stride length. It is the same for everyone, so the race stays fair.
- **Analysis** only uses full days up to yesterday. Monthly winners also include the current month.
- **Long periods** use the long-term statistics of Home Assistant. They start when the sensor is turned on. If a sensor has no statistics, only the days still kept by the recorder are available.
- **Privacy:** everyone who can see the dashboard sees the steps of all participants. Ask before you add someone.

## Preview without Home Assistant

`index.html` shows the card with simulated data (`python3 -m http.server`).

## Translations

All texts are in `TEXT` in `step-challenge-card.js`. German is the original and English is maintained alongside it. The other languages were translated with AI assistance. Corrections are welcome.

## License

[MIT](LICENSE)
