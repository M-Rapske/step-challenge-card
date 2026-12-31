/*! Step Challenge Card | MIT | for https://www.home-assistant.io/integrations/mobile_app */
const VERSION = "0.2.0";
const CARD_TYPE = "step-challenge-card";
const DOMAIN = "mobile_app";
const MIN = 60e3, HOUR = 3600e3, DAY = 24 * HOUR;
/** A device that has not reported steps for this many days no longer takes part. */
const SILENT_DAYS = 7;
/** More steps in one day are a glitch of the counter, for example a zero in between. */
const MAX_DAY = 150000;

const ICON = {
  check: "M9 16.17L4.83 12l-1.42 1.41L9 19L21 7l-1.41-1.41z",
  chevron: "M8.59 16.58L13.17 12L8.59 7.41L10 6l6 6l-6 6z",
  play: "M8 5v14l11-7z",
  stop: "M6 6h12v12H6z",
  trophy: "M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0 0 11 15.9V19H7v2h10v-2h-4v-3.1a5.01 5.01 0 0 0 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2M5 8V7h2v3.82C5.84 10.4 5 9.3 5 8m14 0c0 1.3-.84 2.4-2 2.82V7h2z",
  flag: "M14.4 6 14 4H5v17h2v-7h5.6l.4 2h7V6z",
  bolt: "M11 21h-1l1-7H7.5c-.58 0-.57-.32-.38-.66s.05-.08.07-.12C8.48 10.94 10.42 7.54 13 3h1l-1 7h3.5c.49 0 .56.33.47.51l-.07.15C12.96 17.55 11 21 11 21",
  star: "M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z",
  streak: "M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67M11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8",
  phone: "M17 1.01 7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99M17 19H7V5h10z",
  eye: "M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5M12 17a5 5 0 1 1 0-10 5 5 0 0 1 0 10m0-8a3 3 0 1 0 0 6 3 3 0 0 0 0-6",
  eyeoff: "M12 7a5 5 0 0 1 5 5c0 .65-.13 1.26-.36 1.83l2.92 2.92A11.8 11.8 0 0 0 23 12c-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7M2 4.27l2.28 2.28.46.46A11.8 11.8 0 0 0 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3zM7.53 9.8l1.55 1.55A2.8 2.8 0 0 0 9 12a3 3 0 0 0 3 3c.22 0 .44-.03.65-.08l1.55 1.55A5 5 0 0 1 7 12c0-.79.2-1.53.53-2.2",
};

const TEXT = {
  de: {
    title: "Schritte-Wettbewerb", overview: "Übersicht", analysis: "Analyse", view: "Ansicht", period: "Zeitraum", loading: "Schritte werden geladen …",
    none: "Kein Gerät meldet Schritte", noneText: "Schalte in der Home-Assistant-App unter Einstellungen → Companion App → Sensoren den Schrittsensor ein.",
    failed: "Die Sensorliste konnte nicht geladen werden. Neuer Versuch in einer Minute.", today: "Heute", yesterday: "Gestern", week: "Woche", month: "Monat", year: "Jahr",
    lastWeek: "Letzte Woche", lastMonth: "Letzter Monat", steps: "Schritte", forms: { one: "Schritt" }, replay: "Rennen abspielen", stop: "Anhalten", tie: "Gleichstand", noSteps: "Noch keine Schritte", noStepsText: "In diesem Zeitraum liegen keine Daten vor.",
    allHidden: "Alle sind ausgeblendet", allHiddenText: "Blende unten mindestens eine Person ein.", notes: "Das fällt auf", allFine: "Gerade fällt nichts auf", fewer: "Weniger anzeigen",
    winners: "Bisherige Sieger", people: "Teilnehmer", show: "Einblenden", hide: "Ausblenden", hidden: "Ausgeblendet", noToday: "Heute noch keine Daten", noData: "Keine Daten",
    range: "Zeitraum", d7: "7 Tage", d30: "30 Tage", y1: "12 Monate", key: "Auf einen Blick", full: "Nur ganze Tage, bis gestern", first: "Platz 1", total: "Schritte zusammen", avg: "Schnitt pro Tag", best: "Bester Tag",
    histLoad: "Verlauf wird geladen …", histNone: "Noch keine ganzen Tage aufgezeichnet.", histErr: "Der Verlauf konnte nicht geladen werden.", history: "Verlauf", perDay: "Schritte pro Tag", perMonth: "Schnitt pro Tag, je Monat", gap: "Abstand zur Spitze", gapSub: "Wer oben liegt, führt in der Summe.",
    compare: "Alle im Vergleich", person: "Person", sum: "Summe", goalDays: "Tage am Ziel", wins: "Tagessiege", weekdays: "Welcher Wochentag liegt wem?", weekdaysSub: "Schritte im Schnitt. Kräftige Farbe steht für viele Schritte.", weekday: "Tag",
    months: "Monatssieger", second: "Platz 2", running: "läuft noch", records: "Rekorde der letzten 12 Monate", bestWeek: "Beste Woche", longest: "Längste Serie am Ziel", closest: "Knappster Tagessieg", km: "km", mi: "mi",
    goalDay: (g) => `Ziel: ${g} Schritte`, goalSpan: (a, g) => `Ziel bis heute: ${a} Schritte (${g} pro Tag)`, est: (c) => `Entfernung geschätzt mit ${c} cm Schrittlänge`,
    leads: (n) => `${n} führt`, won: (n) => `${n} hat gewonnen`, ahead: (s, n) => `${s} Schritte vor ${n}`, alone: (s) => `${s} Schritte`, moreNotes: (n) => `${n} weitere anzeigen`, nDays: (n) => n===1?"1 Tag":`${n} Tage`, streak: (n) => `Serie: ${n} Tage`,
    ofGoal: (p) => `${p} vom Tagesziel`, idle: (n) => n===1?"1 Gerät ohne aktiven Schrittsensor":`${n} Geräte ohne aktiven Schrittsensor`, since: (d) => `Home Assistant hat erst Daten ab ${d}.`, and: "und",
    why: { off: "Schrittsensor ist ausgeschaltet", silent: "Sensor liefert keinen Wert. Prüfe die Berechtigung in der App.", none: "Kein Schrittsensor gefunden", stale: "Seit über 7 Tagen keine neuen Schritte" },
    n: { goal: ["Tagesziel geschafft", (a) => a], close: ["Kopf-an-Kopf-Rennen", (a, b, s) => `Zwischen ${a} und ${b} liegen nur ${s} Schritte.`], record: ["Neuer Bestwert", (a, s) => `${a} hat mit ${s} Schritten den besten Tag seit 30 Tagen.`], streak: ["Starke Serie", (a, d) => `${a}: ${d} in Folge am Ziel`], quiet: ["Heute noch keine Schritte gemeldet", (a) => `${a}. Oft hilft es, die App kurz zu öffnen.`] },
    form: { title: "Titel", view: "Startansicht", period: "Zeitraum beim Start", goal: "Tagesziel", stride: "Schrittlänge", exclude: "Personen oder Sensoren ausschließen", show_inactive: "Geräte ohne aktiven Schrittsensor auflisten" },
  },
  en: {
    title: "Step challenge", overview: "Overview", analysis: "Analysis", view: "View", period: "Period", loading: "Loading steps …",
    none: "No device reports steps", noneText: "In the Home Assistant app, open Settings → Companion app → Sensors and turn on the steps sensor.",
    failed: "The sensor list could not be loaded. Trying again in a minute.", today: "Today", yesterday: "Yesterday", week: "Week", month: "Month", year: "Year",
    lastWeek: "Last week", lastMonth: "Last month", steps: "steps", forms: { one: "step" }, replay: "Play the race", stop: "Stop", tie: "It's a tie", noSteps: "No steps yet", noStepsText: "There is no data for this period.",
    allHidden: "Everyone is hidden", allHiddenText: "Show at least one person below.", notes: "Worth a look", allFine: "Nothing stands out right now", fewer: "Show less",
    winners: "Previous winners", people: "Participants", show: "Show", hide: "Hide", hidden: "Hidden", noToday: "No data yet today", noData: "No data",
    range: "Period", d7: "7 days", d30: "30 days", y1: "12 months", key: "At a glance", full: "Full days only, up to yesterday", first: "First place", total: "Steps combined", avg: "Average per day", best: "Best day",
    histLoad: "Loading history …", histNone: "No full days recorded yet.", histErr: "The history could not be loaded.", history: "History", perDay: "Steps per day", perMonth: "Daily average by month", gap: "Distance to the lead", gapSub: "Whoever is on top leads in total.",
    compare: "Everyone compared", person: "Person", sum: "Total", goalDays: "Days at goal", wins: "Daily wins", weekdays: "Who likes which weekday?", weekdaysSub: "Average steps. A strong colour means many steps.", weekday: "Day",
    months: "Monthly winners", second: "Second", running: "still running", records: "Records of the last 12 months", bestWeek: "Best week", longest: "Longest goal streak", closest: "Closest daily win", km: "km", mi: "mi",
    goalDay: (g) => `Goal: ${g} steps`, goalSpan: (a, g) => `Goal up to today: ${a} steps (${g} per day)`, est: (c) => `Distance estimated with a ${c} cm stride`,
    leads: (n) => `${n} leads`, won: (n) => `${n} won`, ahead: (s, n) => `${s} steps ahead of ${n}`, alone: (s) => `${s} steps`, moreNotes: (n) => `Show ${n} more`, nDays: (n) => n===1?"1 day":`${n} days`, streak: (n) => `Streak: ${n} days`,
    ofGoal: (p) => `${p} of the daily goal`, idle: (n) => n===1?"1 device without an active steps sensor":`${n} devices without an active steps sensor`, since: (d) => `Home Assistant only has data from ${d}.`, and: "and",
    why: { off: "Steps sensor is turned off", silent: "The sensor has no value. Check the permission in the app.", none: "No steps sensor found", stale: "No new steps for more than 7 days" },
    n: { goal: ["Daily goal reached", (a) => a], close: ["Neck and neck", (a, b, s) => `Only ${s} steps between ${a} and ${b}.`], record: ["New personal best", (a, s) => `${a} has the best day in 30 days with ${s} steps.`], streak: ["Strong streak", (a, d) => `${a}: ${d} in a row at the goal`], quiet: ["No steps reported yet today", (a) => `${a}. Opening the app for a moment often helps.`] },
    form: { title: "Title", view: "Start view", period: "Period at start", goal: "Daily goal", stride: "Stride length", exclude: "Exclude people or sensors", show_inactive: "List devices without an active steps sensor" },
  },
  nl: {
    title: "Stappenwedstrijd", overview: "Overzicht", analysis: "Analyse", view: "Weergave", period: "Periode", loading: "Stappen worden geladen …",
    none: "Geen apparaat meldt stappen", noneText: "Open in de Home Assistant-app Instellingen → Companion app → Sensoren en zet de stappensensor aan.",
    failed: "De sensorlijst kon niet worden geladen. Nieuwe poging over een minuut.", today: "Vandaag", yesterday: "Gisteren", week: "Week", month: "Maand", year: "Jaar",
    lastWeek: "Vorige week", lastMonth: "Vorige maand", steps: "stappen", forms: { one: "stap" }, replay: "Race afspelen", stop: "Stoppen", tie: "Gelijkspel", noSteps: "Nog geen stappen", noStepsText: "Er zijn geen gegevens voor deze periode.",
    allHidden: "Iedereen is verborgen", allHiddenText: "Toon hieronder minstens één persoon.", notes: "Dit valt op", allFine: "Er valt nu niets op", fewer: "Minder tonen",
    winners: "Eerdere winnaars", people: "Deelnemers", show: "Tonen", hide: "Verbergen", hidden: "Verborgen", noToday: "Vandaag nog geen gegevens", noData: "Geen gegevens",
    range: "Periode", d7: "7 dagen", d30: "30 dagen", y1: "12 maanden", key: "In één oogopslag", full: "Alleen hele dagen, tot en met gisteren", first: "Eerste plaats", total: "Stappen samen", avg: "Gemiddeld per dag", best: "Beste dag",
    histLoad: "Verloop wordt geladen …", histNone: "Nog geen hele dagen vastgelegd.", histErr: "Het verloop kon niet worden geladen.", history: "Verloop", perDay: "Stappen per dag", perMonth: "Daggemiddelde per maand", gap: "Afstand tot de koploper", gapSub: "Wie bovenaan ligt, leidt in totaal.",
    compare: "Iedereen vergeleken", person: "Persoon", sum: "Totaal", goalDays: "Dagen op doel", wins: "Dagzeges", weekdays: "Wie houdt van welke weekdag?", weekdaysSub: "Gemiddeld aantal stappen. Een sterke kleur betekent veel stappen.", weekday: "Dag",
    months: "Maandwinnaars", second: "Tweede", running: "loopt nog", records: "Records van de laatste 12 maanden", bestWeek: "Beste week", longest: "Langste reeks op doel", closest: "Krapste dagzege", km: "km", mi: "mi",
    goalDay: (g) => `Doel: ${g} stappen`, goalSpan: (a, g) => `Doel tot vandaag: ${a} stappen (${g} per dag)`, est: (c) => `Afstand geschat met een staplengte van ${c} cm`,
    leads: (n) => `${n} leidt`, won: (n) => `${n} heeft gewonnen`, ahead: (s, n) => `${s} stappen voor ${n}`, alone: (s) => `${s} stappen`, moreNotes: (n) => `Nog ${n} tonen`, nDays: (n) => n===1?"1 dag":`${n} dagen`, streak: (n) => `Reeks: ${n} dagen`,
    ofGoal: (p) => `${p} van het dagdoel`, idle: (n) => n===1?"1 apparaat zonder actieve stappensensor":`${n} apparaten zonder actieve stappensensor`, since: (d) => `Home Assistant heeft pas gegevens vanaf ${d}.`, and: "en",
    why: { off: "Stappensensor staat uit", silent: "De sensor geeft geen waarde. Controleer de toestemming in de app.", none: "Geen stappensensor gevonden", stale: "Al meer dan 7 dagen geen nieuwe stappen" },
    n: { goal: ["Dagdoel gehaald", (a) => a], close: ["Nek aan nek", (a, b, s) => `Tussen ${a} en ${b} zitten maar ${s} stappen.`], record: ["Nieuw persoonlijk record", (a, s) => `${a} heeft met ${s} stappen de beste dag in 30 dagen.`], streak: ["Sterke reeks", (a, d) => `${a}: ${d} op rij op doel`], quiet: ["Vandaag nog geen stappen gemeld", (a) => `${a}. Vaak helpt het om de app even te openen.`] },
    form: { title: "Titel", view: "Startweergave", period: "Periode bij start", goal: "Dagdoel", stride: "Staplengte", exclude: "Personen of sensoren uitsluiten", show_inactive: "Apparaten zonder actieve stappensensor tonen" },
  },
  fr: {
    title: "Défi de pas", overview: "Aperçu", analysis: "Analyse", view: "Vue", period: "Période", loading: "Chargement des pas …",
    none: "Aucun appareil ne transmet de pas", noneText: "Dans l’application Home Assistant, ouvrez Paramètres → Application compagnon → Capteurs et activez le capteur de pas.",
    failed: "La liste des capteurs n’a pas pu être chargée. Nouvel essai dans une minute.", today: "Aujourd’hui", yesterday: "Hier", week: "Semaine", month: "Mois", year: "Année",
    lastWeek: "Semaine dernière", lastMonth: "Mois dernier", steps: "pas", forms: {}, replay: "Lancer la course", stop: "Arrêter", tie: "Égalité", noSteps: "Pas encore de pas", noStepsText: "Aucune donnée pour cette période.",
    allHidden: "Tout le monde est masqué", allHiddenText: "Affichez au moins une personne ci-dessous.", notes: "À remarquer", allFine: "Rien de particulier pour le moment", fewer: "Afficher moins",
    winners: "Vainqueurs précédents", people: "Participants", show: "Afficher", hide: "Masquer", hidden: "Masqué", noToday: "Pas encore de données aujourd’hui", noData: "Aucune donnée",
    range: "Période", d7: "7 jours", d30: "30 jours", y1: "12 mois", key: "En un coup d’œil", full: "Jours complets uniquement, jusqu’à hier", first: "Première place", total: "Pas cumulés", avg: "Moyenne par jour", best: "Meilleur jour",
    histLoad: "Chargement de l’historique …", histNone: "Aucun jour complet enregistré.", histErr: "L’historique n’a pas pu être chargé.", history: "Historique", perDay: "Pas par jour", perMonth: "Moyenne quotidienne par mois", gap: "Écart avec la tête", gapSub: "La ligne du haut mène au total.",
    compare: "Comparaison", person: "Personne", sum: "Total", goalDays: "Jours à l’objectif", wins: "Victoires du jour", weekdays: "Qui préfère quel jour ?", weekdaysSub: "Moyenne de pas. Une couleur soutenue signifie beaucoup de pas.", weekday: "Jour",
    months: "Vainqueurs du mois", second: "Deuxième", running: "en cours", records: "Records des 12 derniers mois", bestWeek: "Meilleure semaine", longest: "Plus longue série à l’objectif", closest: "Victoire la plus serrée", km: "km", mi: "mi",
    goalDay: (g) => `Objectif : ${g} pas`, goalSpan: (a, g) => `Objectif à ce jour : ${a} pas (${g} par jour)`, est: (c) => `Distance estimée avec un pas de ${c} cm`,
    leads: (n) => `${n} mène`, won: (n) => `Victoire : ${n}`, ahead: (s, n) => `${s} pas devant ${n}`, alone: (s) => `${s} pas`, moreNotes: (n) => `Afficher ${n} de plus`, nDays: (n) => n===1?"1 jour":`${n} jours`, streak: (n) => `Série : ${n} jours`,
    ofGoal: (p) => `${p} de l’objectif du jour`, idle: (n) => n===1?"1 appareil sans capteur de pas actif":`${n} appareils sans capteur de pas actif`, since: (d) => `Home Assistant n’a des données que depuis le ${d}.`, and: "et",
    why: { off: "Le capteur de pas est désactivé", silent: "Le capteur n’a pas de valeur. Vérifiez l’autorisation dans l’application.", none: "Aucun capteur de pas trouvé", stale: "Aucun nouveau pas depuis plus de 7 jours" },
    n: { goal: ["Objectif du jour atteint", (a) => a], close: ["Au coude à coude", (a, b, s) => `Seulement ${s} pas entre ${a} et ${b}.`], record: ["Nouveau record", (a, s) => `${a} : meilleur jour depuis 30 jours avec ${s} pas.`], streak: ["Belle série", (a, d) => `${a} : ${d} de suite à l’objectif`], quiet: ["Aucun pas reçu aujourd’hui", (a) => `${a}. Ouvrir brièvement l’application aide souvent.`] },
    form: { title: "Titre", view: "Vue de départ", period: "Période de départ", goal: "Objectif du jour", stride: "Longueur du pas", exclude: "Exclure des personnes ou capteurs", show_inactive: "Lister les appareils sans capteur de pas actif" },
  },
  it: {
    title: "Sfida di passi", overview: "Panoramica", analysis: "Analisi", view: "Vista", period: "Periodo", loading: "Caricamento dei passi …",
    none: "Nessun dispositivo invia passi", noneText: "Nell’app Home Assistant apri Impostazioni → App companion → Sensori e attiva il sensore dei passi.",
    failed: "Impossibile caricare l’elenco dei sensori. Nuovo tentativo tra un minuto.", today: "Oggi", yesterday: "Ieri", week: "Settimana", month: "Mese", year: "Anno",
    lastWeek: "Settimana scorsa", lastMonth: "Mese scorso", steps: "passi", forms: { one: "passo" }, replay: "Avvia la gara", stop: "Ferma", tie: "Parità", noSteps: "Ancora nessun passo", noStepsText: "Nessun dato per questo periodo.",
    allHidden: "Tutti sono nascosti", allHiddenText: "Mostra almeno una persona qui sotto.", notes: "Da notare", allFine: "Al momento niente da segnalare", fewer: "Mostra meno",
    winners: "Vincitori precedenti", people: "Partecipanti", show: "Mostra", hide: "Nascondi", hidden: "Nascosto", noToday: "Oggi ancora nessun dato", noData: "Nessun dato",
    range: "Periodo", d7: "7 giorni", d30: "30 giorni", y1: "12 mesi", key: "In sintesi", full: "Solo giorni interi, fino a ieri", first: "Primo posto", total: "Passi in totale", avg: "Media al giorno", best: "Giorno migliore",
    histLoad: "Caricamento dello storico …", histNone: "Ancora nessun giorno intero registrato.", histErr: "Impossibile caricare lo storico.", history: "Andamento", perDay: "Passi al giorno", perMonth: "Media giornaliera per mese", gap: "Distacco dalla testa", gapSub: "Chi sta in alto è in testa nel totale.",
    compare: "Tutti a confronto", person: "Persona", sum: "Totale", goalDays: "Giorni con obiettivo", wins: "Vittorie del giorno", weekdays: "Chi preferisce quale giorno?", weekdaysSub: "Media dei passi. Un colore intenso indica molti passi.", weekday: "Giorno",
    months: "Vincitori del mese", second: "Secondo", running: "in corso", records: "Record degli ultimi 12 mesi", bestWeek: "Settimana migliore", longest: "Serie più lunga con obiettivo", closest: "Vittoria più stretta", km: "km", mi: "mi",
    goalDay: (g) => `Obiettivo: ${g} passi`, goalSpan: (a, g) => `Obiettivo fino a oggi: ${a} passi (${g} al giorno)`, est: (c) => `Distanza stimata con un passo di ${c} cm`,
    leads: (n) => `${n} è in testa`, won: (n) => `Ha vinto ${n}`, ahead: (s, n) => `${s} passi davanti a ${n}`, alone: (s) => `${s} passi`, moreNotes: (n) => `Mostra altri ${n}`, nDays: (n) => n===1?"1 giorno":`${n} giorni`, streak: (n) => `Serie: ${n} giorni`,
    ofGoal: (p) => `${p} dell’obiettivo del giorno`, idle: (n) => n===1?"1 dispositivo senza sensore dei passi attivo":`${n} dispositivi senza sensore dei passi attivo`, since: (d) => `Home Assistant ha dati solo dal ${d}.`, and: "e",
    why: { off: "Il sensore dei passi è disattivato", silent: "Il sensore non ha un valore. Controlla l’autorizzazione nell’app.", none: "Nessun sensore dei passi trovato", stale: "Nessun nuovo passo da oltre 7 giorni" },
    n: { goal: ["Obiettivo del giorno raggiunto", (a) => a], close: ["Testa a testa", (a, b, s) => `Solo ${s} passi tra ${a} e ${b}.`], record: ["Nuovo primato", (a, s) => `${a}: giorno migliore degli ultimi 30 con ${s} passi.`], streak: ["Ottima serie", (a, d) => `${a}: ${d} di fila con obiettivo raggiunto`], quiet: ["Oggi ancora nessun passo ricevuto", (a) => `${a}. Spesso basta aprire un attimo l’app.`] },
    form: { title: "Titolo", view: "Vista iniziale", period: "Periodo iniziale", goal: "Obiettivo del giorno", stride: "Lunghezza del passo", exclude: "Escludi persone o sensori", show_inactive: "Elenca i dispositivi senza sensore dei passi attivo" },
  },
  es: {
    title: "Reto de pasos", overview: "Resumen", analysis: "Análisis", view: "Vista", period: "Periodo", loading: "Cargando pasos …",
    none: "Ningún dispositivo envía pasos", noneText: "En la app de Home Assistant abre Ajustes → App complementaria → Sensores y activa el sensor de pasos.",
    failed: "No se pudo cargar la lista de sensores. Nuevo intento en un minuto.", today: "Hoy", yesterday: "Ayer", week: "Semana", month: "Mes", year: "Año",
    lastWeek: "Semana pasada", lastMonth: "Mes pasado", steps: "pasos", forms: { one: "paso" }, replay: "Ver la carrera", stop: "Parar", tie: "Empate", noSteps: "Aún no hay pasos", noStepsText: "No hay datos para este periodo.",
    allHidden: "Todos están ocultos", allHiddenText: "Muestra al menos a una persona abajo.", notes: "Llama la atención", allFine: "Ahora mismo no destaca nada", fewer: "Mostrar menos",
    winners: "Ganadores anteriores", people: "Participantes", show: "Mostrar", hide: "Ocultar", hidden: "Oculto", noToday: "Hoy aún no hay datos", noData: "Sin datos",
    range: "Periodo", d7: "7 días", d30: "30 días", y1: "12 meses", key: "De un vistazo", full: "Solo días completos, hasta ayer", first: "Primer puesto", total: "Pasos en total", avg: "Media por día", best: "Mejor día",
    histLoad: "Cargando historial …", histNone: "Aún no hay días completos registrados.", histErr: "No se pudo cargar el historial.", history: "Evolución", perDay: "Pasos por día", perMonth: "Media diaria por mes", gap: "Distancia al primer puesto", gapSub: "Quien está arriba lidera en total.",
    compare: "Comparación", person: "Persona", sum: "Total", goalDays: "Días con objetivo", wins: "Victorias del día", weekdays: "¿A quién le va qué día?", weekdaysSub: "Media de pasos. Un color intenso indica muchos pasos.", weekday: "Día",
    months: "Ganadores del mes", second: "Segundo", running: "en curso", records: "Récords de los últimos 12 meses", bestWeek: "Mejor semana", longest: "Racha más larga con objetivo", closest: "Victoria más ajustada", km: "km", mi: "mi",
    goalDay: (g) => `Objetivo: ${g} pasos`, goalSpan: (a, g) => `Objetivo hasta hoy: ${a} pasos (${g} al día)`, est: (c) => `Distancia estimada con un paso de ${c} cm`,
    leads: (n) => `${n} va en cabeza`, won: (n) => `Ha ganado ${n}`, ahead: (s, n) => `${s} pasos por delante de ${n}`, alone: (s) => `${s} pasos`, moreNotes: (n) => `Mostrar ${n} más`, nDays: (n) => n===1?"1 día":`${n} días`, streak: (n) => `Racha: ${n} días`,
    ofGoal: (p) => `${p} del objetivo diario`, idle: (n) => n===1?"1 dispositivo sin sensor de pasos activo":`${n} dispositivos sin sensor de pasos activo`, since: (d) => `Home Assistant solo tiene datos desde el ${d}.`, and: "y",
    why: { off: "El sensor de pasos está desactivado", silent: "El sensor no da ningún valor. Revisa el permiso en la app.", none: "No se encontró ningún sensor de pasos", stale: "Sin pasos nuevos desde hace más de 7 días" },
    n: { goal: ["Objetivo diario conseguido", (a) => a], close: ["Codo con codo", (a, b, s) => `Solo ${s} pasos entre ${a} y ${b}.`], record: ["Nueva mejor marca", (a, s) => `${a}: mejor día en 30 días con ${s} pasos.`], streak: ["Gran racha", (a, d) => `${a}: ${d} seguidos con objetivo`], quiet: ["Hoy aún no se han recibido pasos", (a) => `${a}. Suele ayudar abrir la app un momento.`] },
    form: { title: "Título", view: "Vista inicial", period: "Periodo inicial", goal: "Objetivo diario", stride: "Longitud del paso", exclude: "Excluir personas o sensores", show_inactive: "Listar dispositivos sin sensor de pasos activo" },
  },
  pl: {
    title: "Wyzwanie kroków", overview: "Przegląd", analysis: "Analiza", view: "Widok", period: "Okres", loading: "Wczytywanie kroków …",
    none: "Żadne urządzenie nie przesyła kroków", noneText: "W aplikacji Home Assistant otwórz Ustawienia → Aplikacja towarzysząca → Czujniki i włącz czujnik kroków.",
    failed: "Nie udało się wczytać listy czujników. Kolejna próba za minutę.", today: "Dziś", yesterday: "Wczoraj", week: "Tydzień", month: "Miesiąc", year: "Rok",
    lastWeek: "Zeszły tydzień", lastMonth: "Zeszły miesiąc", steps: "kroków", forms: { one: "krok", few: "kroki" }, replay: "Odtwórz wyścig", stop: "Zatrzymaj", tie: "Remis", noSteps: "Brak kroków", noStepsText: "Brak danych dla tego okresu.",
    allHidden: "Wszyscy są ukryci", allHiddenText: "Pokaż poniżej co najmniej jedną osobę.", notes: "Warto zauważyć", allFine: "Teraz nic się nie wyróżnia", fewer: "Pokaż mniej",
    winners: "Poprzedni zwycięzcy", people: "Uczestnicy", show: "Pokaż", hide: "Ukryj", hidden: "Ukryto", noToday: "Dziś jeszcze brak danych", noData: "Brak danych",
    range: "Okres", d7: "7 dni", d30: "30 dni", y1: "12 miesięcy", key: "W skrócie", full: "Tylko pełne dni, do wczoraj", first: "Pierwsze miejsce", total: "Kroki razem", avg: "Średnio na dzień", best: "Najlepszy dzień",
    histLoad: "Wczytywanie historii …", histNone: "Nie zapisano jeszcze pełnych dni.", histErr: "Nie udało się wczytać historii.", history: "Przebieg", perDay: "Kroki na dzień", perMonth: "Średnia dzienna w miesiącu", gap: "Strata do lidera", gapSub: "Najwyższa linia prowadzi w sumie.",
    compare: "Porównanie wszystkich", person: "Osoba", sum: "Suma", goalDays: "Dni z celem", wins: "Wygrane dni", weekdays: "Kto lubi który dzień?", weekdaysSub: "Średnia liczba kroków. Mocny kolor oznacza dużo kroków.", weekday: "Dzień",
    months: "Zwycięzcy miesiąca", second: "Drugie miejsce", running: "trwa", records: "Rekordy ostatnich 12 miesięcy", bestWeek: "Najlepszy tydzień", longest: "Najdłuższa seria z celem", closest: "Najmniejsza przewaga dnia", km: "km", mi: "mi",
    goalDay: (g) => `Cel: ${g} kroków`, goalSpan: (a, g) => `Cel do dziś: ${a} kroków (${g} dziennie)`, est: (c) => `Odległość szacowana przy długości kroku ${c} cm`,
    leads: (n) => `Prowadzi ${n}`, won: (n) => `Wygrywa ${n}`, ahead: (s, n) => `Przewaga ${s} kroków, drugie miejsce: ${n}`, alone: (s) => `${s} kroków`, moreNotes: (n) => `Pokaż więcej: ${n}`, nDays: (n) => n===1?"1 dzień":`${n} dni`, streak: (n) => `Seria: ${n} dni`,
    ofGoal: (p) => `${p} celu dziennego`, idle: (n) => `Urządzenia bez aktywnego czujnika kroków: ${n}`, since: (d) => `Home Assistant ma dane dopiero od ${d}.`, and: "i",
    why: { off: "Czujnik kroków jest wyłączony", silent: "Czujnik nie podaje wartości. Sprawdź uprawnienia w aplikacji.", none: "Nie znaleziono czujnika kroków", stale: "Brak nowych kroków od ponad 7 dni" },
    n: { goal: ["Cel dzienny osiągnięty", (a) => a], close: ["Łeb w łeb", (a, b, s) => `${a} – ${b}: różnica tylko ${s} kroków.`], record: ["Nowy rekord", (a, s) => `${a}: najlepszy dzień od 30 dni, ${s} kroków.`], streak: ["Świetna seria", (a, d) => `${a}: ${d} z rzędu z celem`], quiet: ["Dziś jeszcze nie przesłano kroków", (a) => `${a}. Często pomaga krótkie otwarcie aplikacji.`] },
    form: { title: "Tytuł", view: "Widok początkowy", period: "Okres początkowy", goal: "Cel dzienny", stride: "Długość kroku", exclude: "Wyklucz osoby lub czujniki", show_inactive: "Pokaż urządzenia bez aktywnego czujnika kroków" },
  },
};
const textFor = (lang) => TEXT[String(lang || "en").toLowerCase().split(/[-_]/)[0]] || TEXT.en;

const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const icon = (name, cls = "") => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[name]}"/></svg>`;
const num = (v) => { if (v == null || v === "" || typeof v === "boolean") return null; const n = Number(v); return Number.isFinite(n) ? n : null; };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const sumOf = (l) => l.reduce((a, b) => a + b, 0);

/* Days are "2026-12-30" in the time zone of Home Assistant, the same days its statistics use. */
const formats = new Map();
export function keyOf(ms, zone) {
  if (!formats.has(zone)) formats.set(zone, new Intl.DateTimeFormat("en-CA", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit" }));
  return formats.get(zone).format(ms);
}
const noon = (key) => Date.parse(`${key}T12:00:00Z`);
export const addDays = (key, n) => new Date(noon(key) + n * DAY).toISOString().slice(0, 10);
export const daysBetween = (a, b) => Math.round((noon(b) - noon(a)) / DAY);
const weekdayOf = (key) => new Date(noon(key)).getUTCDay();
const keysFrom = (a, b) => Array.from({ length: Math.max(0, daysBetween(a, b) + 1) }, (_, i) => addDays(a, i));
/** Midnight of a day in the given time zone. */
export function dayStart(key, zone) {
  const offset = (ms) => { const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: zone, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" }).formatToParts(ms).map((x) => [x.type, Number(x.value)])); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - ms; };
  const utc = Date.parse(`${key}T00:00:00Z`), guess = utc - offset(utc); return utc - offset(guess);
}
/** First and last day of a period. */
export function spanOf(period, today, first = 1) {
  const week = addDays(today, -((weekdayOf(today) - first + 7) % 7)), month = `${today.slice(0, 8)}01`, before = addDays(month, -1);
  return { today: [today, today], yesterday: [addDays(today, -1), addDays(today, -1)], week: [week, today], month: [month, today], year: [`${today.slice(0, 4)}-01-01`, today], lastWeek: [addDays(week, -7), addDays(week, -1)], lastMonth: [`${before.slice(0, 8)}01`, before] }[period];
}

/* Steps sensors of the companion apps. "day" counts from midnight, "boot" counts on until the phone restarts. */
const SENSORS = { pedometer_steps: "day", health_connect_steps: "day", daily_steps: "day", steps_sensor: "boot" };
const SENSOR = /_(pedometer_steps|health_connect_steps|steps_sensor|daily_steps)$/;
const readable = (s) => Boolean(s) && num(s.state) != null;

/** Sorts the devices of the companion app into people who can take part and devices without readable steps. */
export function buildPeople(list, hass, hide = new Set()) {
  const owner = new Map(), devices = new Map(), people = new Map();
  for (const s of Object.values(hass.states)) if (s.entity_id.startsWith("person.")) for (const id of [s.attributes.device_trackers].flat()) if (id) owner.set(id, s);
  for (const r of list) {
    if (r.platform !== DOMAIN || !r.device_id) continue;
    if (!devices.has(r.device_id)) devices.set(r.device_id, { id: r.device_id, person: null, on: [], off: 0, silent: 0, out: 0 });
    const d = devices.get(r.device_id);
    if (r.entity_id.startsWith("device_tracker.")) { d.person = owner.get(r.entity_id) || d.person; continue; }
    const kind = r.entity_id.startsWith("sensor.") && SENSOR.exec(r.unique_id || "")?.[1]; if (!kind) continue;
    if (hide.has(r.entity_id)) d.out++; else if (r.disabled_by) d.off++; else if (readable(hass.states[r.entity_id])) d.on.push({ id: r.entity_id, kind: SENSORS[kind] }); else d.silent++;
  }
  const idle = [];
  for (const d of devices.values()) {
    const info = hass.devices?.[d.id] || {}, name = info.name_by_user || info.name || info.model || "?", p = d.person;
    if (p && hide.has(p.entity_id)) continue;
    if (!d.on.length) { if (!d.out) idle.push({ id: d.id, name, person: p?.entity_id, reason: d.silent ? "silent" : d.off ? "off" : "none" }); continue; }
    const id = p?.entity_id || d.id;
    if (!people.has(id)) people.set(id, { id, name: p?.attributes.friendly_name || name, picture: typeof p?.attributes.entity_picture === "string" ? p.attributes.entity_picture : null, sources: [], devices: [] });
    people.get(id).sources.push(...d.on); people.get(id).devices.push(name);
  }
  const all = [...people.values()].sort((a, b) => (a.id < b.id ? -1 : 1)); all.forEach((p, i) => { p.color = i < 8 ? i : 8; }); // the colour belongs to the person, not to the rank
  return { people: all.sort((a, b) => a.name.localeCompare(b.name)), idle: idle.filter((d) => !people.has(d.person)).sort((a, b) => a.name.localeCompare(b.name)) };
}

/** Steps between a and b from single readings: [[time, steps since a], ...], or null if nothing was reported. */
export function walked(series, a, b, kind) {
  let carry = null, out = [], sum = 0;
  for (const [t, v] of series) {
    if (v == null) continue; if (t <= a) { carry = v; continue; } if (t > b) break;
    if (kind === "day") { if (!out.length && v === carry) continue; while (out.length && out.at(-1)[1] > v) out.pop(); out.push([t, v]); } // yesterday's value stays until the phone reports again
    else { if (carry != null) sum += v >= carry ? v - carry : v; carry = v; if (sum > 0) out.push([t, sum]); }
  }
  return out.length && out.at(-1)[1] <= MAX_DAY ? [[a, 0], ...out] : null;
}
/** Steps per day from the daily statistics. */
export function daysFromStats(rows, kind, zone) {
  const out = new Map(); let prev = null;
  for (const r of rows) {
    const s = num(r.state), v = kind === "boot" ? num(r.change) : s != null && s !== prev ? s : null; if (s != null) prev = s;
    if (v > 0 && v <= MAX_DAY) out.set(keyOf(r.start, zone), Math.round(v));
  }
  return out;
}
export const total = (days, from, to) => { let sum = null; for (const [k, v] of days) if (k >= from && k <= to) sum = (sum || 0) + v; return sum; };
/** Longest run of days at the goal. A day without data ends it. */
export function longestStreak(days, goal, from, to) {
  let n = 0, best = null; for (const k of keysFrom(from, to)) { n = days.get(k) >= goal ? n + 1 : 0; if (n && (!best || n > best.n)) best = { n, from: addDays(k, 1 - n), to: k }; }
  return best;
}
/** Days in a row at the goal up to today. Today only counts once the goal is reached. */
export function currentStreak(days, goal, today) { let k = days.get(today) >= goal ? today : addDays(today, -1), n = 0; while (days.get(k) >= goal) { n++; k = addDays(k, -1); } return n; }
/** Ranking of a period, best first. */
export const ranking = (people, from, to) => people.map((p) => ({ p, v: total(p.days, from, to) })).filter((x) => x.v != null).sort((a, b) => b.v - a.v);
/** How often everyone had the most steps of a day. Needs at least two people with data. */
export function dayWins(people, from, to) {
  const wins = new Map(people.map((p) => [p.id, 0])); let close = null;
  for (const k of keysFrom(from, to)) { const r = ranking(people, k, k); if (r.length < 2 || r[0].v === r[1].v) continue; wins.set(r[0].p.id, wins.get(r[0].p.id) + 1); const gap = r[0].v - r[1].v; if (!close || gap < close.gap) close = { gap, key: k, a: r[0].p, b: r[1].p }; }
  return { wins, close };
}
const lerp = (pts, t) => { if (!pts?.length || t < pts[0][0]) return 0; for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) { const [a, x] = pts[i - 1], [b, y] = pts[i]; return b === a ? y : x + ((y - x) * (t - a)) / (b - a); } return pts.at(-1)[1]; };

const FEET = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='34' height='20'%3E%3Cpath d='M9 2.6c3-.9 7.5-.5 7.5 2.3s-4.5 3.2-7.5 2.2c-1.3-.5-1.3-4 0-4.5M2 5a2.3 2.3 0 0 1 2.4-2.3H6c1 0 1 4.6 0 4.6H4.4A2.3 2.3 0 0 1 2 5M26 12.9c3-1 7.5-.6 7.5 2.2s-4.5 3.2-7.5 2.3c-1.3-.5-1.3-4 0-4.5M19 15a2.3 2.3 0 0 1 2.4-2.3H23c1 0 1 4.6 0 4.6h-1.6A2.3 2.3 0 0 1 19 15'/%3E%3C/svg%3E\")";
const STYLE = `
:host { display:block; --good:#0a7d5f; --medium:#a86400; --bad:#c9302a; --p0:#1f74c4; --p1:#d9541e; --p2:#00a383; --p3:#b07a00; --p4:#7a55c7; --p5:#5b9a1f; --p6:#c93c7e; --p7:#1b9dbd; --p8:#6b7a82;
  --ink:var(--primary-text-color,#16242b); --muted:var(--secondary-text-color,#5b6a72); --surface:var(--ha-card-background,var(--card-background-color,#fff));
  --accent:var(--primary-color,#0288d1); --line:color-mix(in srgb,var(--ink) 13%,transparent); --tint:color-mix(in srgb,var(--ink) 5%,var(--surface)); }
:host([dark]) { --good:#37d3ab; --medium:#ffc04a; --bad:#ff7169; --p0:#3f92e6; --p1:#ea6a30; --p2:#12a886; --p3:#c98f0c; --p4:#957ce6; --p5:#5fa52a; --p6:#e0558f; --p7:#22a5c0; --p8:#93a1a9; }
* { box-sizing:border-box; }
ha-card { display:block; overflow:clip; color:var(--ink); background:var(--surface); border-radius:var(--ha-card-border-radius,12px); font-family:var(--ha-font-family-body,var(--primary-font-family,system-ui,sans-serif)); font-size:14px; line-height:1.45; container-type:inline-size; }
button { font:inherit; color:inherit; cursor:pointer; } button:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }
h2,h3,h4,p { margin:0; } [hidden] { display:none !important; }
.i { flex:none; width:20px; height:20px; fill:currentColor; }
.wrap { padding:20px; }
.head { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; }
h2 { font-size:20px; font-weight:600; line-height:1.25; overflow-wrap:anywhere; }
h3 { font-size:16px; font-weight:600; } .sub { color:var(--muted); }
.seg { display:inline-flex; flex-wrap:wrap; padding:3px; border-radius:20px; background:var(--tint); }
.seg button { min-height:36px; padding:0 14px; border:0; border-radius:17px; background:none; }
.seg button[aria-pressed=true] { background:var(--surface); box-shadow:0 1px 3px rgba(0,0,0,.25); font-weight:600; }
.facts { display:grid; grid-template-columns:repeat(auto-fit,minmax(150px,1fr)); gap:16px 20px; margin-top:12px; }
.fact { min-width:0; } .fact span { display:block; font-size:13px; color:var(--muted); } .fact b { display:block; font-size:20px; font-weight:600; line-height:1.3; overflow-wrap:anywhere; } .fact small { display:block; font-size:13px; color:var(--muted); overflow-wrap:anywhere; }
.notes { margin:10px 0 0; padding:0; list-style:none; border-radius:14px; background:var(--tint); }
.notes li + li { border-top:1px solid var(--line); }
.note { display:flex; gap:12px; width:100%; padding:12px 14px; } .note b { display:block; font-weight:600; } .note span { color:var(--muted); overflow-wrap:anywhere; }
.note .i { margin-top:1px; } .s-warn { color:var(--medium); } .s-info { color:var(--muted); } .s-ok { color:var(--good); }
.link { min-height:40px; padding:0; border:0; background:none; color:var(--ink); font-weight:600; text-align:left; text-decoration:underline; text-underline-offset:3px; }
svg.p { overflow:visible; } svg.p path { fill:none; stroke-linejoin:round; stroke-linecap:round; vector-effect:non-scaling-stroke; }
.hint { margin-top:10px; color:var(--muted); font-size:13px; }
.plot { position:relative; margin-top:16px; } .plot h4 { font-size:13px; font-weight:600; } .plot h4 span { font-weight:400; color:var(--muted); }
.area { position:relative; margin:6px 0 0 64px; touch-action:pan-y; } .area svg { display:block; width:100%; height:100%; }
.y { position:absolute; right:calc(100% + 8px); transform:translateY(-50%); font-size:12px; color:var(--muted); white-space:nowrap; font-variant-numeric:tabular-nums; }
.xs { position:relative; height:18px; margin:4px 0 0 64px; font-size:12px; color:var(--muted); } .xs span { position:absolute; transform:translateX(-50%); white-space:nowrap; }
.cross { position:absolute; top:0; bottom:0; width:1px; background:var(--ink); opacity:.45; pointer-events:none; }
.read { min-height:20px; margin-top:8px; font-size:13px; font-variant-numeric:tabular-nums; color:var(--muted); } .read b { color:var(--ink); font-weight:600; }
.cols { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr)); gap:0 32px; align-items:start; }
.scroll { overflow-x:auto; margin-top:8px; } table { width:100%; border-collapse:collapse; font-variant-numeric:tabular-nums; } th { font-size:13px; font-weight:400; color:var(--muted); text-align:right; vertical-align:bottom; padding:6px 0 6px 12px; } td { padding:9px 0 9px 12px; border-top:1px solid var(--line); text-align:right; white-space:nowrap; } th:first-child,td:first-child { padding-left:0; text-align:left; } td small { color:var(--muted); }
.msg { padding:48px 20px; text-align:center; color:var(--muted); } .msg b { display:block; color:var(--ink); font-size:16px; }
section { margin-top:20px; } .shut { margin-top:0; border-top:1px solid var(--line); } .fold { display:flex; align-items:center; gap:8px; width:100%; min-height:44px; padding:0; border:0; background:none; font-weight:600; text-align:left; } .fold .i { color:var(--muted); transition:transform .2s; transform:rotate(-90deg); } .fold[aria-expanded=false] .i { transform:rotate(90deg); } .fold small { min-width:22px; padding:1px 7px; border-radius:11px; background:var(--tint); color:var(--muted); font-size:13px; text-align:center; } section > h3 .fold .i { margin-left:auto; } .fold + div > .notes,.fold + div > .tiles { margin-top:4px; } .sechead { display:flex; flex-wrap:wrap; align-items:flex-start; justify-content:space-between; gap:8px 12px; margin-bottom:10px; }
dl { margin:8px 0 0; } dl div { display:flex; justify-content:space-between; gap:14px; padding:9px 0; border-top:1px solid var(--line); } dl div:first-child { border-top:0; } dt { min-width:0; } dd { margin:0; text-align:right; font-weight:600; font-variant-numeric:tabular-nums; } dd small { display:block; font-size:13px; font-weight:400; color:var(--muted); }
.c0 { --c:var(--p0); } .c1 { --c:var(--p1); } .c2 { --c:var(--p2); } .c3 { --c:var(--p3); } .c4 { --c:var(--p4); } .c5 { --c:var(--p5); } .c6 { --c:var(--p6); } .c7 { --c:var(--p7); } .c8 { --c:var(--p8); }
.face { position:relative; flex:none; display:inline-flex; align-items:center; justify-content:center; width:38px; height:38px; border-radius:50%; border:3px solid var(--c); background:color-mix(in srgb,var(--c) 26%,var(--surface)); color:var(--ink); font-size:13px; font-weight:700; line-height:1; overflow:hidden; } .face img { width:100%; height:100%; object-fit:cover; }
.dot { flex:none; display:inline-block; width:11px; height:11px; border-radius:50%; background:var(--c); } .who { display:inline-flex; align-items:center; gap:8px; }
.controls { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-top:16px; }
.race { --c:var(--muted); margin:12px 0; padding:20px; border-radius:20px; background:linear-gradient(155deg,color-mix(in srgb,var(--c) 24%,var(--surface)),color-mix(in srgb,var(--c) 7%,var(--surface)) 75%); }
.top { display:flex; align-items:flex-start; justify-content:space-between; gap:16px; } .top > div { min-width:0; }
.cond { display:flex; align-items:center; gap:8px; font-size:16px; font-weight:600; font-variant-numeric:tabular-nums; } .cond .i { width:26px; height:26px; color:var(--c); }
.lead { display:block; margin-top:8px; font-size:36px; font-weight:600; line-height:1.1; letter-spacing:-.025em; overflow-wrap:anywhere; } .behind { display:block; margin-top:4px; min-height:20px; color:var(--muted); font-variant-numeric:tabular-nums; }
.play { flex:none; display:inline-flex; align-items:center; gap:6px; min-height:40px; padding:0 16px 0 12px; border:0; border-radius:20px; background:var(--surface); box-shadow:0 1px 3px rgba(0,0,0,.25); font-weight:600; }
.lanes { position:relative; margin-top:18px; } .lane { position:absolute; left:0; right:0; top:0; display:block; width:100%; height:78px; padding:0; border:0; background:none; text-align:left; transition:transform .45s cubic-bezier(.3,.7,.3,1); }
.lrow { display:flex; align-items:baseline; gap:10px; } .rank { flex:none; min-width:16px; font-weight:700; color:var(--muted); font-variant-numeric:tabular-nums; } .lname { flex:1; min-width:0; font-size:16px; font-weight:600; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; } .lval { flex:none; font-size:18px; font-weight:600; font-variant-numeric:tabular-nums; } .lval small { margin-left:8px; font-size:13px; font-weight:400; color:var(--muted); }
.track { position:relative; display:block; height:38px; margin-top:4px; } .track::before { content:""; position:absolute; left:0; right:0; top:9px; height:20px; border-radius:10px; background:color-mix(in srgb,var(--ink) 9%,transparent); }
.trail { position:absolute; left:0; top:9px; height:20px; width:19px; border-radius:10px; background:color-mix(in srgb,var(--c) 34%,transparent); overflow:hidden; } .trail::after { content:""; position:absolute; inset:0; background:var(--c); -webkit-mask:${FEET} 0 0/34px 20px repeat-x; mask:${FEET} 0 0/34px 20px repeat-x; }
.goal { position:absolute; top:3px; bottom:3px; width:0; border-left:2px dashed var(--ink); opacity:.55; } .run { position:absolute; left:0; top:0; }
.soft .trail { transition:width .8s ease-out; } .soft .run { transition:left .8s ease-out; }
.go .run .face { animation:walk .42s ease-in-out infinite alternate; } .lane:nth-child(even) .run .face { animation-delay:-.2s; } @keyframes walk { from { transform:translateY(1px) rotate(-7deg); } to { transform:translateY(-4px) rotate(7deg); } }
.crown { position:absolute; right:-7px; top:-5px; width:19px; height:19px; padding:2px; border-radius:50%; background:#ffc53d; color:#3d2c00; opacity:0; transform:scale(.3); transition:.3s; } .first .crown { opacity:1; transform:none; }
.legend { display:flex; flex-wrap:wrap; gap:4px 16px; margin-top:8px; font-size:13px; color:var(--muted); } .legend span { display:inline-flex; align-items:center; gap:7px; } .k { width:0; height:14px; border-left:2px dashed var(--ink); opacity:.55; }
.tiles { display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr)); gap:14px; margin-top:10px; }
.tile { min-width:0; padding:14px 16px 10px; border-radius:16px; background:var(--tint); } .tname { display:flex; align-items:center; gap:8px; font-weight:600; } .tname .i { color:var(--muted); } .champ { display:flex; align-items:center; gap:12px; margin-top:10px; } .champ b { display:block; font-size:18px; font-weight:600; line-height:1.25; overflow-wrap:anywhere; } .champ small { display:block; font-size:13px; color:var(--muted); font-variant-numeric:tabular-nums; }
.places { margin:8px 0 0; padding:0; list-style:none; font-size:13px; } .places li { display:flex; gap:10px; padding:4px 0; font-variant-numeric:tabular-nums; } .places span { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.list { margin:8px 0 0; padding:0; list-style:none; } .list li { display:flex; align-items:center; gap:12px; min-height:64px; padding:10px 0; border-top:1px solid var(--line); } .list.wide { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr)); gap:0 32px; } .list.plain li { min-height:0; }
.info { flex:1; min-width:0; } .info b { display:block; font-weight:600; overflow-wrap:anywhere; } .info small { display:block; font-size:13px; color:var(--muted); overflow-wrap:anywhere; } .off .face,.off .info { opacity:.5; } .list .i { color:var(--muted); }
.meter { display:block; height:5px; margin-top:6px; border-radius:3px; background:var(--line); overflow:hidden; } .meter i { display:block; height:100%; border-radius:3px; background:var(--c); }
.eye { flex:none; display:inline-flex; align-items:center; justify-content:center; width:44px; height:44px; border:0; border-radius:50%; background:none; } .eye:hover { background:var(--tint); } .eye[aria-pressed=true] .i { color:var(--ink); }
.chips { display:flex; flex-wrap:wrap; gap:8px; margin-top:16px; } .chip { display:inline-flex; align-items:center; gap:8px; min-height:40px; padding:0 14px 0 12px; border:1px solid var(--line); border-radius:20px; background:none; } .chip[aria-pressed=true] { background:var(--tint); font-weight:600; } .chip[aria-pressed=false] { color:var(--muted); } .chip[aria-pressed=false] .dot { background:none; box-shadow:inset 0 0 0 2px var(--c); } .chip .i { width:18px; height:18px; color:var(--muted); }
.gridl { stroke:var(--line); stroke-width:1; } svg.p .ln { stroke:var(--c); stroke-width:2.5; } .heat td + td { text-align:center; padding:8px 4px; border:2px solid var(--surface); border-radius:8px; background:color-mix(in srgb,var(--accent) calc(var(--h) * 1%),var(--surface)); } .heat table { border-collapse:separate; border-spacing:0; } .heat th + th { text-align:center; } .heat td:first-child { border:0; }
@container (max-width:480px) { .wrap { padding:16px; } .facts { grid-template-columns:1fr 1fr; } .race { padding:16px; } .lead { font-size:28px; } .seg button { padding:0 11px; } .controls .seg { width:100%; } .controls .seg button { flex:1 0 auto; } .play span { display:none; } .play { width:44px; height:44px; padding:0; justify-content:center; } table { font-size:13px; } th { font-size:12px; } td,th { padding-left:8px; } }
@media (prefers-reduced-motion:reduce) { * { transition:none !important; animation:none !important; } }
`;

/* Home Assistant provides HTMLElement; the fallback lets Node import the calculations for tests. */
const Base = globalThis.HTMLElement || class {};
const PERIODS = ["today", "yesterday", "week", "month", "year"], STORE = "step_challenge_card", LANE = 86;

class StepChallengeCard extends Base {
  static getStubConfig() { return {}; }
  static getConfigForm() {
    const f = textFor(document.querySelector("home-assistant")?.hass?.language || document.documentElement.lang || navigator.language), t = f.form;
    const select = (options) => ({ select: { mode: "dropdown", options } });
    return {
      schema: [{ name: "title", selector: { text: {} } }, { name: "", type: "grid", schema: [{ name: "view", selector: select(["overview", "analysis"].map((value) => ({ value, label: f[value] }))) }, { name: "period", selector: select(PERIODS.map((value) => ({ value, label: f[value] }))) },
        { name: "goal", selector: { number: { min: 500, max: 50000, step: 500, mode: "box", unit_of_measurement: f.steps } } }, { name: "stride", selector: { number: { min: 30, max: 120, step: 1, mode: "box", unit_of_measurement: "cm" } } }] },
        { name: "exclude", selector: { entity: { multiple: true, filter: [{ domain: "person" }, { integration: DOMAIN, domain: "sensor" }] } } }, { name: "show_inactive", selector: { boolean: {} } }],
      computeLabel: (item) => t[item.name],
    };
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {}; this._slots = new Map(); this._hidden = new Set(); this._folded = new Set(); this._range = 7; this._stats = {}; this._raw = {}; this._seen = new Set();
    this.shadowRoot.innerHTML = `<style>${STYLE}</style><ha-card><div class="wrap"></div></ha-card>`;
    this._wrap = this.shadowRoot.querySelector(".wrap");
    this.shadowRoot.addEventListener("click", (e) => this._click(e));
    this.shadowRoot.addEventListener("error", (e) => { if (e.target.tagName === "IMG") e.target.replaceWith(e.target.alt); }, true); // no picture: show the initials
    this._wrap.addEventListener("pointermove", (e) => this._hover(e));
    this._wrap.addEventListener("pointerdown", (e) => this._hover(e));
    this._wrap.addEventListener("pointerleave", () => this._hover(null));
  }

  setConfig(config) {
    if (!config || typeof config !== "object") throw new Error("Invalid configuration");
    for (const k of ["goal", "stride"]) if (config[k] != null && !(num(config[k]) > 0)) throw new Error(`${k} must be a positive number`);
    if (config.exclude != null && !Array.isArray(config.exclude)) throw new Error("exclude must be a list");
    if (config.period != null && !PERIODS.includes(config.period)) throw new Error(`period must be one of: ${PERIODS.join(", ")}`);
    this._stop(); this._config = config; this._view = config.view === "analysis" ? "analysis" : "overview"; this._period = config.period || "today"; this._goal = num(config.goal) ?? 10000; this._stride = num(config.stride) ?? 70; this._model = null;
    this._draw(); this._load();
  }
  set hass(hass) {
    const before = this._hass; this._hass = hass; this.toggleAttribute("dark", Boolean(hass?.themes?.darkMode));
    if (before && before.entities === hass.entities && before.devices === hass.devices && this._watch && !this._watch.some((id) => before.states[id] !== hass.states[id]) && before.locale === hass.locale && before.language === hass.language && before.themes === hass.themes) return;
    this._model = null; this._schedule(); this._load();
  }
  get hass() { return this._hass; }
  connectedCallback() { this._timer = setInterval(() => { if (!document.hidden) { this._model = null; this._load(); this._schedule(); } }, MIN); this._schedule(); this._load(); }
  disconnectedCallback() { clearInterval(this._timer); this._stop(); }
  getCardSize() { return 9; }
  getGridOptions() { return { columns: 12, min_columns: 6 }; }
  _schedule() { if (this._frame) return; this._frame = requestAnimationFrame(() => { this._frame = null; this._draw(); }); }

  /* ---------- formatting ---------- */
  get t() { return textFor(this._hass?.locale?.language || this._hass?.language); }
  get _lang() { return this._hass?.locale?.language || this._hass?.language || "en"; }
  get _zone() { return this._hass?.config?.time_zone || Intl.DateTimeFormat().resolvedOptions().timeZone; }
  get _today() { return keyOf(Date.now(), this._zone); }
  get _first() { const f = { sunday: 0, monday: 1, tuesday: 2, wednesday: 3, thursday: 4, friday: 5, saturday: 6 }[this._hass?.locale?.first_weekday]; if (f != null) return f; try { const l = new Intl.Locale(this._lang); return (l.getWeekInfo?.() || l.weekInfo).firstDay % 7; } catch { return 1; } }
  _n(v, digits = 0) { return new Intl.NumberFormat(this._lang, { minimumFractionDigits: digits, maximumFractionDigits: digits, useGrouping: "always" }).format(v || 0).replace("-", "−"); }
  /** "1 step", "2 steps": puts the number into a sentence with the right form of the word. */
  _s(say, v, ...rest) { const n = this._n(v), form = this.t.forms[new Intl.PluralRules(this._lang).select(v)], text = say(n, ...rest); return form ? text.replace(`${n} ${this.t.steps}`, `${n} ${form}`) : text; }
  _pct(v) { return `${this._n(v)} %`; }
  _far(steps) { const km = (steps * this._stride) / 1e5, us = this._hass.config?.unit_system?.length === "mi", v = us ? km / 1.609344 : km; return `${this._n(v, v < 100 ? 1 : 0)} ${us ? this.t.mi : this.t.km}`; }
  _date(key, o) { return new Intl.DateTimeFormat(this._lang, { timeZone: "UTC", ...o }).format(noon(key)); }
  _day(key, year = false) { return this._date(key, { day: "numeric", month: "short", ...(year ? { year: "numeric" } : {}) }); }
  _time(ms) { const f = this._hass.locale?.time_format, hour12 = f === "12" ? true : f === "24" ? false : undefined; return new Intl.DateTimeFormat(this._lang, { timeZone: this._zone, hour: "2-digit", minute: "2-digit", hour12 }).format(ms); }
  _names(l) { return l.length < 2 ? l.join("") : `${l.slice(0, -1).join(", ")} ${this.t.and} ${l.at(-1)}`; }
  _face(p, extra = "") { const s = p.name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => [...w][0]).join("").toUpperCase(); return `<span class="face c${p.color}">${p.picture ? `<img src="${esc(p.picture)}" alt="${esc(s)}">` : esc(s)}</span>${extra}`; }

  /* ---------- data ---------- */
  _series(src) {
    const s = this._hass.states[src.id], l = [...(this._raw[src.id] || [])], v = num(s?.state), at = Date.parse(s?.last_updated);
    if (v != null && Number.isFinite(at) && (!l.length || (at > l.at(-1)[0] && l.at(-1)[1] !== v))) l.push([at, v]);
    return l;
  }
  _people() {
    if (!this._list) return null;
    if (this._model) return this._model;
    const { people, idle } = buildPeople(this._list, this._hass, new Set(this._config.exclude || [])), zone = this._zone, today = this._today, days = [addDays(today, -1), today], edge = [dayStart(days[0], zone), dayStart(today, zone), Infinity];
    for (const p of people) {
      p.days = new Map(); p.curve = {};
      const add = (k, v) => { if (v > 0 && v > (p.days.get(k) || 0)) p.days.set(k, Math.round(v)); }; // several devices: the best one of the day counts, never the sum
      for (const src of p.sources) {
        const series = this._series(src), rows = this._stats[src.id];
        if (rows?.length) for (const [k, v] of daysFromStats(rows, src.kind, zone)) { if (k < days[0] || (k === days[0] && !this._raw[src.id]?.length)) add(k, v); }
        else if (series.length) for (const k of keysFrom(keyOf(series[0][0], zone), addDays(today, -2))) add(k, walked(series, dayStart(k, zone), dayStart(addDays(k, 1), zone), src.kind)?.at(-1)[1]);
        days.forEach((k, i) => { const w = walked(series, edge[i], edge[i + 1], src.kind); if (!w) return; if (!(p.curve[k]?.at(-1)[1] >= w.at(-1)[1])) p.curve[k] = w; add(k, w.at(-1)[1]); });
      }
      p.last = [...p.days.keys()].sort().at(-1);
    }
    const known = this._ready && !this._error, awake = known ? people.filter((p) => p.last && daysBetween(p.last, today) <= SILENT_DAYS) : people;
    if (known) for (const p of people) if (!awake.includes(p)) idle.push({ id: p.id, name: p.name, reason: "stale" });
    this._watch = [...this._list.filter((r) => SENSOR.test(r.unique_id || "")).map((r) => r.entity_id), ...Object.keys(this._hass.states).filter((id) => id.startsWith("person."))];
    this._model = { all: awake, on: awake.filter((p) => !this._hidden.has(p.id)), idle, today };
    return this._model;
  }
  async _load() {
    if (!this._hass?.callWS || !this.isConnected || this._busy) return;
    this._busy = true;
    try { await this._fetch(); } finally { this._busy = false; }
  }
  async _fetch() {
    const ws = (q) => this._hass.callWS(q), now = Date.now();
    if (!this._prefs) { this._prefs = true; try { const r = await ws({ type: "frontend/get_user_data", key: STORE }); if (Array.isArray(r?.value?.hidden)) this._hidden = new Set(r.value.hidden); if (Array.isArray(r?.value?.folded)) this._folded = new Set(r.value.folded); } catch (error) { console.warn(`${CARD_TYPE}: user data`, error); } }
    if (!this._list || this._listFor !== this._hass.entities) { // the list with the unique IDs is only read again when an entity changes
      if (this._listError && now - this._listAt < MIN) return;
      const mark = this._hass.entities; this._listAt = now;
      try { this._list = (await ws({ type: "config/entity_registry/list" })).filter((r) => r.platform === DOMAIN); this._listFor = mark; this._listError = false; this._statsAt = this._rawAt = 0; }
      catch (error) { this._listError = true; console.warn(`${CARD_TYPE}: registry`, error); }
      this._model = null; this._schedule(); if (!this._list) return;
    }
    const today = this._today, turned = this._loadedDay !== today, ids = this._list.filter((r) => !r.disabled_by && SENSOR.test(r.unique_id || "") && this._hass.states[r.entity_id]).map((r) => r.entity_id);
    const iso = (key) => new Date(dayStart(key, this._zone)).toISOString(); let fresh = false;
    if (!ids.length) { this._ready = true; this._model = null; return this._schedule(); }
    if (turned || !this._statsAt || now - this._statsAt > HOUR) {
      try { const r = await ws({ type: "recorder/statistics_during_period", start_time: iso(addDays(today, -400)), statistic_ids: ids, period: "day", types: ["state", "change"] }); this._stats = Object.fromEntries(Object.entries(r).map(([id, l]) => [id, l.map((x) => ({ ...x, start: typeof x.start === "number" ? x.start : Date.parse(x.start) }))])); this._error = false; }
      catch (error) { this._error = true; console.warn(`${CARD_TYPE}: statistics`, error); }
      this._statsAt = now; fresh = true;
    }
    if (turned || !this._rawAt || now - this._rawAt > 5 * MIN) { // without statistics the history of the recorder has to do
      const read = async (list, from) => { if (!list.length) return; const r = await ws({ type: "history/history_during_period", start_time: iso(from), entity_ids: list, minimal_response: true, no_attributes: true }); for (const id of list) this._raw[id] = (r[id] || []).map((x) => [(x.lu ?? x.lc) * 1000, num(x.s)]); };
      try { await read(ids.filter((id) => this._stats[id]?.length), addDays(today, -1)); await read(ids.filter((id) => !this._stats[id]?.length), addDays(today, -31)); } catch (error) { this._error = true; console.warn(`${CARD_TYPE}: history`, error); }
      this._rawAt = now; fresh = true;
    }
    this._loadedDay = today;
    if (fresh) { this._ready = true; this._model = null; this._schedule(); }
  }

  /* ---------- drawing ---------- */
  _draw() {
    if (!this._hass) return;
    const t = this.t, m = this._people(), msg = (a, b = "") => { this._stop(); this._patch([["msg", `<div class="msg"><b>${a}</b><p>${b}</p></div>`]]); };
    if (!m) return msg(this._listError ? t.failed : t.loading);
    if (!this._ready) return msg(t.loading);
    const idle = this._idleHtml(m);
    if (!m.all.length) { this._stop(); return this._patch([["msg", `<div class="msg"><b>${t.none}</b><p>${t.noneText}</p></div>`], ["idle", idle]]); }
    const head = `<div class="head"><h2>${esc(this._config.title || t.title)}</h2><div class="seg" role="group" aria-label="${t.view}">${["overview", "analysis"].map((k) => `<button data-view="${k}" data-key="v-${k}" aria-pressed="${this._view === k}">${t[k]}</button>`).join("")}</div></div>`;
    if (this._view === "analysis") { this._stop(); return this._patch([["head", head], ...this._drawAnalysis(m)]); }
    this._patch([["head", head], ["race", this._raceHtml(m)], ["notes", this._notesHtml(m)], ["winners", this._winnersHtml(m)], ["people", this._peopleHtml(m)], ["idle", idle]]);
    this._raceUpdate(m);
  }
  /** Replaces only the parts whose markup changed, so focus, scrolling and the race survive live updates. */
  _patch(parts) {
    const keys = parts.map((p) => p[0]).join("|");
    if (keys !== this._keys) { this._wrap.textContent = ""; this._slots.clear(); this._keys = keys; }
    for (const [key, html] of parts) {
      let slot = this._slots.get(key);
      if (!slot) { slot = { el: document.createElement("div") }; this._slots.set(key, slot); this._wrap.append(slot.el); }
      if (slot.html === html) continue;
      const focus = this.shadowRoot.activeElement, name = focus && slot.el.contains(focus) ? focus.dataset.key : null, left = slot.el.querySelector(".scroll")?.scrollLeft;
      slot.el.innerHTML = html; slot.html = html;
      if (name) slot.el.querySelector(`[data-key="${CSS.escape(name)}"]`)?.focus({ preventScroll: true });
      if (left) slot.el.querySelector(".scroll").scrollLeft = left;
    }
  }

  /** Start of a section that can be folded. Close it with </div></section>. While folded it shows how much is inside. */
  _fold(id, title, count) { const shut = this._folded.has(id); return `<section${shut ? ' class="shut"' : ""}>${this._foldHead(id, title, count)}<div${shut ? " hidden" : ""}>`; }
  _foldHead(id, title, count) { const shut = this._folded.has(id); return `<h3><button class="fold" data-fold="${id}" data-key="f-${id}" aria-expanded="${!shut}">${title}${shut && count ? `<small>${count}</small>` : ""}${icon("chevron")}</button></h3>`; }

  /* ---------- race ---------- */
  /** Only the frame of the race. Numbers and positions are set by _place, so that nothing jumps. */
  _raceHtml(m) {
    const t = this.t, seg = `<div class="controls"><div class="seg" role="group" aria-label="${t.period}">${PERIODS.map((k) => `<button data-period="${k}" data-key="p-${k}" aria-pressed="${this._period === k}">${t[k]}</button>`).join("")}</div></div>`;
    const [from, to] = spanOf(this._period, m.today, this._first), l = m.on.filter((p) => total(p.days, from, to) != null || (this._period !== "yesterday" && p.last)), some = l.some((p) => total(p.days, from, to) != null);
    if (!m.on.length || !some) return `${seg}<div class="race"><div class="msg"><b>${m.on.length ? t.noSteps : t.allHidden}</b><p>${m.on.length ? t.noStepsText : t.allHiddenText}</p></div></div>`;
    const n = daysBetween(from, to) + 1, g = this._n(this._goal);
    return `${seg}<div class="race" data-race="${esc([this._period, from, ...l.map((p) => p.id)].join("|"))}"><div class="top"><div><span class="cond">${icon("trophy")}<span class="when"></span></span><b class="lead"></b><span class="behind"></span></div>${l.length ? `<button class="play" data-act="play" data-key="play" aria-label="${t.replay}">${icon("play")}<span>${t.replay}</span></button>` : ""}</div>
      <div class="lanes" style="height:${l.length * LANE - 8}px">${l.map((p) => `<button class="lane c${p.color}" data-id="${esc(p.id)}" data-info="${esc(p.sources[0].id)}" data-key="l-${esc(p.id)}"><span class="lrow"><span class="rank"></span><span class="lname">${esc(p.name)}</span><span class="lval"></span></span><span class="track"><span class="trail"></span><span class="goal" hidden></span><span class="run">${this._face(p, icon("trophy", "crown"))}</span></span></button>`).join("")}</div>
      <div class="legend"><span class="flag" hidden><i class="k"></i>${this._period === "today" || this._period === "yesterday" ? t.goalDay(g) : t.goalSpan(this._n(this._goal * n), g)}</span><span>${t.est(this._n(this._stride))}</span></div></div>`;
  }
  _raceUpdate(m) {
    const box = this._wrap.querySelector("[data-race]"); if (!box) return this._stop();
    const [from, to] = spanOf(this._period, m.today, this._first), single = from === to, n = daysBetween(from, to) + 1;
    const runners = [...box.querySelectorAll(".lane")].map((el) => { const p = m.on.find((x) => x.id === el.dataset.id); return { el, p, end: total(p.days, from, to) || 0, q: (s) => el.querySelector(s) }; });
    for (const r of runners) {
      if (single) { const c = r.p.curve[from]; r.pts = c || (r.end ? [[dayStart(from, this._zone), 0], [dayStart(addDays(from, 1), this._zone), r.end]] : []); }
      else { let s = 0; r.pts = [[0, 0], ...keysFrom(from, to).map((k, i) => [i + 1, (s += r.p.days.get(k) || 0)])]; }
    }
    const top = Math.max(...runners.map((r) => r.end)), goal = this._goal * n, shown = top > goal * 0.35, start = single ? dayStart(from, this._zone) : 0, end = single ? (to === m.today ? Date.now() : dayStart(addDays(to, 1), this._zone)) : n;
    this._race = { box, runners, single, from, start, end, scale: Math.max(top * 1.03, shown ? goal * 1.03 : 0, 1), done: this._period === "yesterday" };
    const w = this._race.scale; for (const r of runners) { const f = r.q(".goal"); f.hidden = !shown; f.style.left = `calc(19px + (100% - 38px) * ${(goal / w).toFixed(4)})`; } box.querySelector(".flag").hidden = !shown;
    if (this._playing) return;
    const id = box.dataset.race;
    if (!this._seen.has(id) && !matchMedia("(prefers-reduced-motion:reduce)").matches && !document.hidden) { this._seen.add(id); return this._play(2200); }
    this._seen.add(id); this._place(null);
  }
  /** Puts everyone where they were at a point of the race. Without a point: the current result. */
  _place(at) {
    const { box, runners, single, from, start, end, scale, done } = this._race, t = this.t, live = at == null, when = live ? end : start + at * (end - start);
    for (const r of runners) r.v = live ? r.end : Math.min(r.end, lerp(r.pts, when));
    const order = [...runners].sort((a, b) => b.v - a.v || b.end - a.end || a.p.name.localeCompare(b.p.name)), [a, b] = order, tie = b && Math.round(a.v) === Math.round(b.v);
    box.querySelector(".lanes").classList.toggle("soft", live);
    order.forEach((r, i) => {
      const x = clamp(r.v / scale, 0, 1).toFixed(4), y = `translateY(${i * LANE}px)`, val = `${this._n(Math.round(r.v))}|${this._far(r.v)}`;
      r.q(".run").style.left = `calc((100% - 38px) * ${x})`; r.q(".trail").style.width = `calc(19px + (100% - 38px) * ${x})`;
      if (r.y !== y) { r.y = y; r.el.style.transform = y; } if (r.val !== val) { r.val = val; const [s, km] = val.split("|"); r.q(".lval").innerHTML = `${s}<small>${km}</small>`; }
      const place = tie && i === 1 ? "1" : String(i + 1); if (r.rank !== place) { r.rank = place; r.q(".rank").textContent = place; } r.el.classList.toggle("first", r.v > 0 && place === "1" && !(tie && a.v === 0));
    });
    const put = (s, x) => { const el = box.querySelector(s); if (el.textContent !== x) el.textContent = x; }, ended = done && live;
    put(".when", live ? t[this._period] : single ? this._time(when) : this._date(addDays(from, Math.min(Math.floor(when), end - 1)), { weekday: "short", day: "numeric", month: "short" }));
    const none = !(a.v > 0);
    put(".lead", none ? t.noSteps : tie ? t.tie : !b ? a.p.name : ended ? t.won(a.p.name) : t.leads(a.p.name));
    put(".behind", none ? "" : !b || tie ? this._s(t.alone, Math.round(a.v)) : this._s(t.ahead, Math.round(a.v) - Math.round(b.v), b.p.name));
    box.style.setProperty("--c", none || tie ? "var(--muted)" : `var(--p${a.p.color})`);
  }
  _play(ms) {
    this._stop(); const began = performance.now(), quick = ms < 3000, button = (on) => { const el = this._race?.box.querySelector(".play"); if (el) { el.innerHTML = `${icon(on ? "stop" : "play")}<span>${on ? this.t.stop : this.t.replay}</span>`; el.setAttribute("aria-label", on ? this.t.stop : this.t.replay); } };
    this._race.box.querySelector(".lanes").classList.add("go"); button(true);
    const tick = (now) => {
      const x = clamp((now - began) / ms, 0, 1);
      if (x >= 1 || !this._race.box.isConnected) { this._playing = null; this._race.box.querySelector(".lanes").classList.remove("go"); button(false); if (this._race.box.isConnected) this._place(null); return; }
      this._place(quick ? 1 - (1 - x) ** 2 : x); this._playing = requestAnimationFrame(tick);
    };
    this._place(0); this._playing = requestAnimationFrame(tick);
  }
  _stop() { if (!this._playing) return false; cancelAnimationFrame(this._playing); this._playing = null; const box = this._race.box; box.querySelector(".lanes").classList.remove("go"); const el = box.querySelector(".play"); el.innerHTML = `${icon("play")}<span>${this.t.replay}</span>`; el.setAttribute("aria-label", this.t.replay); return true; }

  /* ---------- overview ---------- */
  _notesHtml(m) {
    const t = this.t, now = ranking(m.on, m.today, m.today), list = [], add = (level, ic, key, ...a) => list.push({ level, ic, title: t.n[key][0], text: t.n[key][1](...a) });
    const [a, b] = now; if (b && b.v > 1000 && a.v - b.v <= Math.max(300, a.v * 0.05)) list.push({ level: "info", ic: "bolt", title: t.n.close[0], text: this._s((n) => t.n.close[1](a.p.name, b.p.name, n), a.v - b.v) });
    const there = now.filter((x) => x.v >= this._goal); if (there.length) add("ok", "flag", "goal", this._names(there.map((x) => x.p.name)));
    for (const { p, v } of now) { const past = keysFrom(addDays(m.today, -30), addDays(m.today, -1)).map((k) => p.days.get(k)).filter((x) => x != null); if (past.length >= 7 && v > Math.max(...past)) add("ok", "star", "record", p.name, this._n(v)); }
    const runs = m.on.map((p) => [p, currentStreak(p.days, this._goal, m.today)]).filter(([, n]) => n >= 3).sort((x, y) => y[1] - x[1]); if (runs.length) add("ok", "streak", "streak", runs[0][0].name, t.nDays(runs[0][1]));
    const quiet = m.on.filter((p) => !p.days.has(m.today)); if (quiet.length && Date.now() - dayStart(m.today, this._zone) > 10 * HOUR) add("warn", "phone", "quiet", this._names(quiet.map((p) => p.name)));
    const shown = this._allNotes ? list : list.slice(0, 3), rest = list.length - 3;
    return `${this._fold("notes", t.notes, list.length)}${list.length ? `<ul class="notes">${shown.map((n) => `<li><div class="note">${icon(n.ic, `s-${n.level}`)}<div><b>${n.title}</b><span>${esc(n.text)}</span></div></div></li>`).join("")}</ul>${rest > 0 ? `<button class="link" data-act="notes" data-key="notes">${this._allNotes ? t.fewer : t.moreNotes(rest)}</button>` : ""}` : `<div class="notes"><div class="note">${icon("check", "s-ok")}<div>${t.allFine}</div></div></div>`}</div></section>`;
  }
  _winnersHtml(m) {
    const t = this.t, tiles = ["yesterday", "lastWeek", "lastMonth"].map((k) => {
      const r = ranking(m.on, ...spanOf(k, m.today, this._first)); if (r.length < 2) return "";
      const tie = r[0].v === r[1].v, champ = r[0];
      return `<div class="tile"><span class="tname">${icon("trophy")}${t[k]}</span><div class="champ">${this._face(champ.p)}<div><b>${tie ? t.tie : esc(champ.p.name)}</b><small>${this._s(t.alone, champ.v)}</small></div></div><ol class="places">${r.slice(tie ? 0 : 1, 4).map((x, i) => `<li><b>${tie && i < 2 ? 1 : i + (tie ? 1 : 2)}</b><span>${esc(x.p.name)}</span>${this._n(x.v)}</li>`).join("")}</ol></div>`;
    }).join("");
    return tiles ? `${this._fold("winners", t.winners)}<div class="tiles">${tiles}</div></div></section>` : "";
  }
  _peopleHtml(m) {
    const t = this.t;
    return `${this._fold("people", t.people, m.on.length)}<ul class="list wide">${m.all.map((p) => {
      const on = !this._hidden.has(p.id), v = p.days.get(m.today), s = currentStreak(p.days, this._goal, m.today), pc = v ? (v / this._goal) * 100 : 0;
      return `<li class="c${p.color} ${on ? "" : "off"}">${this._face(p)}<div class="info"><b>${esc(p.name)}</b><small>${on ? [v ? t.ofGoal(this._pct(Math.floor(pc))) : t.noToday, s > 1 ? t.streak(s) : ""].filter(Boolean).join(" · ") : t.hidden}</small><small>${esc([...new Set(p.devices)].join(", "))}</small>${on ? `<span class="meter"><i style="width:${clamp(pc, 0, 100).toFixed(1)}%"></i></span>` : ""}</div><button class="eye" data-toggle="${esc(p.id)}" data-key="e-${esc(p.id)}" aria-pressed="${on}" aria-label="${esc(p.name)}: ${on ? t.hide : t.show}" title="${on ? t.hide : t.show}">${icon(on ? "eye" : "eyeoff")}</button></li>`;
    }).join("")}</ul></div></section>`;
  }
  _idleHtml(m) {
    const t = this.t; if (!m.idle.length || this._config.show_inactive === false) return "";
    return `<button class="link" data-act="idle" data-key="idle" aria-expanded="${Boolean(this._openIdle)}">${t.idle(m.idle.length)}</button>${this._openIdle ? `<ul class="list plain">${m.idle.map((d) => `<li>${icon("phone")}<div class="info"><b>${esc(d.name)}</b><small>${t.why[d.reason]}</small></div></li>`).join("")}</ul>` : ""}`;
  }

  /* ---------- analysis ---------- */
  _drawAnalysis(m) {
    const t = this.t, to = addDays(m.today, -1), from = addDays(m.today, -this._range), on = m.on, parts = [];
    parts.push(["chips", `<div class="chips" role="group" aria-label="${t.people}">${m.all.map((p) => { const v = !this._hidden.has(p.id); return `<button class="chip c${p.color}" data-toggle="${esc(p.id)}" data-key="c-${esc(p.id)}" aria-pressed="${v}"><i class="dot"></i>${esc(p.name)}${icon(v ? "eye" : "eyeoff")}</button>`; }).join("")}</div>`]);
    const head = (sub, fold) => `<div class="sechead"><div>${fold ? this._foldHead("key", t.key) : `<h3>${t.key}</h3>`}<p class="sub"${fold && this._folded.has("key") ? " hidden" : ""}>${sub}</p></div><div class="seg" role="group" aria-label="${t.range}">${[[7, t.d7], [30, t.d30], [365, t.y1]].map(([k, l]) => `<button data-range="${k}" data-key="g-${k}" aria-pressed="${this._range === k}">${l}</button>`).join("")}</div></div>`;
    const r = ranking(on, from, to);
    if (!r.length) { parts.push(["key", `<section>${head(!on.length ? t.allHidden : this._error ? t.histErr : t.histNone)}</section>`]); return parts; }
    const inSpan = (p) => [...p.days].filter(([k]) => k >= from && k <= to).sort(([a], [b]) => (a < b ? -1 : 1)), rows = r.map(({ p, v }) => { const d = inSpan(p), best = d.reduce((x, y) => (y[1] > x[1] ? y : x)); return { p, v, d, best, avg: v / d.length, goal: d.filter(([, s]) => s >= this._goal).length }; });
    const { wins } = dayWins(on, from, to), top = rows.reduce((x, y) => (y.best[1] > x.best[1] ? y : x)), all = sumOf(rows.map((x) => x.v)), begin = rows.map((x) => x.d[0][0]).sort()[0], fact = (a, b, c = "") => `<div class="fact"><span>${a}</span><b>${b}</b><small>${c}</small></div>`;
    parts.push(["key", `<section>${head(t.full, true)}<div${this._folded.has("key") ? " hidden" : ""}><div class="facts">${fact(t.first, r[1]?.v === r[0].v ? t.tie : esc(r[0].p.name), r[1] && r[1].v !== r[0].v ? esc(this._s(t.ahead, r[0].v - r[1].v, r[1].p.name)) : this._s(t.alone, r[0].v))}${fact(t.total, this._n(all), this._far(all))}${fact(t.best, this._n(top.best[1]), `${esc(top.p.name)}, ${this._day(top.best[0], this._range > 300)}`)}${fact(t.goalDays, this._n(sumOf(rows.map((x) => x.goal))), t.goalDay(this._n(this._goal)))}</div>${daysBetween(from, begin) > 2 ? `<p class="hint">${t.since(this._day(begin, true))}</p>` : ""}</div></section>`]);
    parts.push(["charts", this._charts(rows, from, to)]);
    parts.push(["compare", `${this._fold("compare", t.compare)}${this._table([t.person, t.sum, t.avg, t.best, t.goalDays, ...(rows.length > 1 ? [t.wins] : [])], rows.map((x) => [this._who(x.p), this._n(x.v), this._n(x.avg), this._n(x.best[1]), `${x.goal}<small> / ${x.d.length}</small>`, ...(rows.length > 1 ? [wins.get(x.p.id)] : [])]))}</div></section>`]);
    if (this._range > 7) parts.push(["week", this._weekdays(rows)]);
    parts.push(["year", this._year(m)]);
    return parts;
  }
  _who(p) { return `<span class="who c${p.color}"><i class="dot"></i>${esc(p.name)}</span>`; }
  _table(heads, rows, cls = "") { return `<div class="scroll ${cls}"><table><thead><tr>${heads.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => (c?.heat != null ? `<td style="--h:${c.heat}">${c.text}</td>` : `<td>${c}</td>`)).join("")}</tr>`).join("")}</tbody></table></div>`; }
  _charts(rows, from, to) {
    const t = this.t, keys = keysFrom(from, to), n = keys.length, year = this._range === 365, svg = (inner) => `<svg class="p" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">${inner}</svg>`;
    const months = [...new Set(keys.map((k) => k.slice(0, 7)))], span = months.map((mo) => { const i = keys.findIndex((k) => k.startsWith(mo)), z = keys.findLastIndex((k) => k.startsWith(mo)); return [i, z]; });
    // points: [position in days, value]; null leaves a gap
    const line = (p) => (year ? span.map(([i, z]) => { const v = keys.slice(i, z + 1).map((k) => p.days.get(k)).filter((x) => x != null); return [(i + z + 1) / 2, v.length && (z - i > 5 || span.length < 3) ? sumOf(v) / v.length : null]; }) : keys.map((k, i) => [i + 0.5, p.days.get(k) ?? null]));
    const nice = (lo, hi) => { const w = (hi - lo) / 4, m = 10 ** Math.floor(Math.log10(w)), s = [1, 2, 5, 10].find((x) => x * m >= w) * m, out = []; for (let y = Math.ceil(lo / s) * s; y <= hi; y += s) out.push(y); return out; };
    const plot = (title, sub, height, lo, hi, series) => { const Y = (v) => (100 - ((v - lo) / (hi - lo)) * 100).toFixed(2), X = (v) => ((v / n) * 1000).toFixed(1);
      const path = (pts) => { let d = "", pen = false; for (const [x, y] of pts) { if (y == null) { pen = false; continue; } d += pen ? `L${X(x)} ${Y(y)}` : `M${X(x)} ${Y(y)}h.01`; pen = true; } return d; }, ticks = nice(lo, hi);
      return `<div class="plot"><h4>${title} <span>${sub}</span></h4><div class="area" style="height:${height}px">${svg(`${ticks.map((y) => `<path class="gridl" d="M0 ${Y(y)}H1000"/>`).join("")}${series.map(([p, pts]) => `<path class="ln c${p.color}" d="${path(pts)}"/>`).join("")}`)}${ticks.map((y) => `<span class="y" style="top:${Y(y)}%">${this._n(y)}</span>`).join("")}<div class="cross" hidden></div></div></div>`; };
    const daily = rows.map((r) => [r.p, line(r.p)]), high = Math.max(...daily.flatMap(([, l]) => l.map((x) => x[1] || 0))) * 1.06, sums = rows.map((r) => { let s = 0; return [r.p, [0, ...keys.map((k) => (s += r.p.days.get(k) || 0))]]; });
    const gaps = sums.map(([p, l]) => [p, l.map((v, i) => [i, v - Math.max(...sums.map(([, x]) => x[i]))])]), low = Math.min(...gaps.flatMap(([, l]) => l.map((x) => x[1])));
    this._hoverAt = (q) => { const i = clamp(Math.floor(q * n), 0, n - 1), j = year ? span.findIndex(([a, z]) => i >= a && i <= z) : i; return [`<b>${year ? this._date(`${months[j]}-15`, { month: "long", year: "numeric" }) : this._date(keys[i], { weekday: "short", day: "numeric", month: "short" })}</b>`, ...daily.map(([p, l]) => `${esc(p.name)} <b>${l[j][1] == null ? "–" : this._n(l[j][1])}</b>`)].join(" · "); };
    const xs = year ? span.map(([i, z], k) => [(i + z + 1) / 2, this._date(`${months[k]}-15`, { month: "short" }), k]).filter(([, , k]) => k % 2) : keys.map((k, i) => [i + 0.5, n === 7 ? this._date(k, { weekday: "short" }) : this._day(k), i]).filter(([, , i]) => n === 7 || i % 7 === 3);
    return `${this._fold("history", t.history)}<div class="legend">${rows.map((r) => `<span class="c${r.p.color}"><i class="dot"></i>${esc(r.p.name)}</span>`).join("")}</div><div class="charts"><p class="read">&nbsp;</p>${plot(year ? t.perMonth : t.perDay, "", 180, 0, high, daily)}${rows.length > 1 && low < 0 ? plot(t.gap, t.gapSub, 130, low * 1.06, -low * 0.04, gaps) : ""}<div class="xs">${xs.map(([x, l]) => `<span style="left:${((x / n) * 100).toFixed(2)}%">${l}</span>`).join("")}</div></div></div></section>`;
  }
  _hover(e) {
    const box = e?.composedPath().find((x) => x.classList?.contains("charts")), plot = box?.querySelector(".area");
    if (!plot) { if (this._lit) { this._lit = false; this._wrap.querySelectorAll(".cross").forEach((x) => { x.hidden = true; }); const r = this._wrap.querySelector(".read"); if (r) r.innerHTML = "&nbsp;"; } return; }
    const rect = plot.getBoundingClientRect(), q = clamp((e.clientX - rect.left) / rect.width, 0, 0.9999);
    this._lit = true; box.querySelectorAll(".cross").forEach((x) => { x.hidden = false; x.style.left = `${q * 100}%`; }); box.querySelector(".read").innerHTML = this._hoverAt(q);
  }
  _weekdays(rows) {
    const t = this.t, order = Array.from({ length: 7 }, (_, i) => (this._first + i) % 7), mean = rows.map((r) => order.map((w) => { const l = r.d.filter(([k]) => weekdayOf(k) === w); return l.length ? sumOf(l.map((x) => x[1])) / l.length : null; })), max = Math.max(...mean.flat()), min = Math.min(...mean.flat().filter((x) => x != null));
    return `${this._fold("weekdays", t.weekdays)}<p class="sub">${t.weekdaysSub}</p>${this._table([t.weekday, ...rows.map((r) => esc(r.p.name))], order.map((w, i) => [this._date(addDays("2026-02-01", w), { weekday: "short" }), ...mean.map((l) => (l[i] == null ? "–" : { heat: Math.round(4 + ((l[i] - min) / (max - min || 1)) * 46), text: this._n(l[i]) }))]), "heat")}</div></section>`;
  }
  _year(m) {
    const t = this.t, on = m.on, goal = this._goal, from = addDays(m.today, -365), months = [...new Set(keysFrom(from, m.today).map((k) => k.slice(0, 7)))].reverse().slice(0, 12), label = (k) => this._date(`${k}-15`, { month: "long", ...(k.slice(0, 4) === m.today.slice(0, 4) ? {} : { year: "numeric" }) });
    const rows = months.map((k, i) => [k, i, ranking(on, `${k}-01`, `${k}-31`)]).filter(([, , r]) => r.length), one = (x) => (x ? `${this._who(x.p)}<br><small>${this._n(x.v)}</small>` : "–");
    const table = on.length > 1 && rows.some(([, , r]) => r.length > 1) ? `${this._fold("months", t.months)}${this._table([t.month, t.first, t.second], rows.map(([k, i, r]) => [`${esc(label(k))}${i ? "" : `<br><small>${t.running}</small>`}`, one(r[0]), one(r[1])]))}</div></section>` : "";
    const best = on.flatMap((p) => [...p.days].filter(([k]) => k >= from).map(([k, v]) => ({ p, k, v }))).reduce((a, b) => (!a || b.v > a.v ? b : a), null); if (!best) return table;
    let week = null; for (let k = spanOf("week", m.today, this._first)[0]; k >= from; k = addDays(k, -7)) { const x = ranking(on, k, addDays(k, 6))[0]; if (x && (!week || x.v > week.v)) week = { ...x, k }; }
    const run = on.map((p) => ({ p, s: longestStreak(p.days, goal, from, m.today) })).filter((x) => x.s).sort((a, b) => b.s.n - a.s.n)[0], { close } = dayWins(on, from, addDays(m.today, -1)), cell = (a, b, c) => `<div><dt>${a}</dt><dd>${b}<small>${c}</small></dd></div>`;
    return `${table}${this._fold("records", t.records)}<dl>${cell(t.best, this._s(t.alone, best.v), `${esc(best.p.name)}, ${this._day(best.k, true)}`)}${week ? cell(t.bestWeek, this._s(t.alone, week.v), `${esc(week.p.name)}, ${this._day(week.k)} – ${this._day(addDays(week.k, 6) > m.today ? m.today : addDays(week.k, 6), true)}`) : ""}${run?.s.n > 1 ? cell(t.longest, t.nDays(run.s.n), `${esc(run.p.name)}, ${this._day(run.s.from)} – ${this._day(run.s.to, true)}`) : ""}${close ? cell(t.closest, esc(this._s(t.alone, close.gap)), `${esc(close.a.name)} – ${esc(close.b.name)}, ${this._day(close.key, true)}`) : ""}</dl></div></section>`;
  }

  /* ---------- actions ---------- */
  /** Stored per user in Home Assistant, so it applies on every device. */
  _save() { this._hass.callWS({ type: "frontend/set_user_data", key: STORE, value: { hidden: [...this._hidden], folded: [...this._folded] } }).catch((error) => console.warn(`${CARD_TYPE}: user data`, error)); }
  _click(e) {
    const el = e.target.closest?.("button"); if (!el) return; const d = el.dataset;
    if (d.view) { this._view = d.view; this._draw(); }
    else if (d.period) { this._stop(); this._period = d.period; this._draw(); }
    else if (d.range) { this._range = Number(d.range); this._draw(); }
    else if (d.act === "play") { if (this._stop()) this._place(null); else if (this._race) this._play(6500); }
    else if (d.act === "notes") { this._allNotes = !this._allNotes; this._draw(); }
    else if (d.act === "idle") { this._openIdle = !this._openIdle; this._draw(); }
    else if (d.toggle) {
      this._stop(); if (!this._hidden.delete(d.toggle)) this._hidden.add(d.toggle); this._model = null; this._draw();
      this._save();
    }
    else if (d.fold) { if (!this._folded.delete(d.fold)) this._folded.add(d.fold); this._draw(); this._save(); }
    else if (d.info) this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: d.info } }));
  }
}

if (globalThis.customElements && !customElements.get(CARD_TYPE)) {
  customElements.define(CARD_TYPE, StepChallengeCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: CARD_TYPE, name: "Step Challenge Card", description: "Schritte-Wettbewerb für die Nutzer der Home-Assistant-App / Step challenge for the users of the Home Assistant app", preview: true, documentationURL: `https://github.com/M-Rapske/${CARD_TYPE}` });
  console.info(`%c ${CARD_TYPE} ${VERSION}`, "font-weight:bold");
}
