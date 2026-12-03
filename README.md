# Konrad Wislo – Arbeiten rund ums Haus

Responsive Website im Gold-/Dunkelgrün-Farbsystem der Visitenkarte. Aufbau und klare Nutzerführung sind durch die lokalen Projekte Mattmeister und Cheercamp inspiriert. Eigenständige Umsetzung ohne Framework oder externe Laufzeit-Abhängigkeiten; Node.js 22 genügt.

## Lokal starten

```sh
npm run dev
```

Website: http://localhost:3000

```sh
npm run check
npm run build
npm run preview
```

`dist/` enthält die statisch hostbare Website. Keine Installation erforderlich.

## Vor der Veröffentlichung

- Namen bestätigen: aus der Karte vorläufig als „Konrad Wislo“ gelesen.
- Telefonnummer, E-Mail, Einsatzgebiet und Geschäftsanschrift in `site-config.js` eintragen. Derzeit werden keine fiktiven Kontaktdaten angezeigt.
- Leistungsbeschreibungen mit dem Betrieb abstimmen.
- Impressum und Datenschutzhinweise in `app.js` anhand der tatsächlichen Unternehmens- und Hostingangaben vervollständigen und prüfen. Aktuell ausdrücklich Entwürfe.
- Entwurfshinweise und `noindex, nofollow` erst nach Fertigstellung entfernen.
- Optional Stimmungsbilder durch echte Arbeitsfotos mit Nutzungsfreigabe ersetzen. Es werden keine Beispielbilder als ausgeführte Kundenprojekte ausgegeben.

Das Anfrageformular ist bewusst serverlos: Ohne E-Mail wird eine Textdatei heruntergeladen. Mit hinterlegter E-Mail öffnet es einen vorausgefüllten Entwurf im E-Mail-Programm; versendet wird erst dort. Keine Kontaktformulardaten werden an einen Webserver geschickt oder dauerhaft im Browser gespeichert. Für einen direkten serverseitigen Versand ist ein eigener Endpunkt erforderlich.

## Vercel

Der aktuelle Entwurf läuft unter https://handwerker-theta.vercel.app. Der lokale Ordner ist mit dem Vercel-Projekt `tobias-projects-0b4b59a5/handwerker` verknüpft.

Die Datei `vercel.json` konfiguriert das Projekt als statische Website:

- Framework Preset: **Other**
- Build Command: `npm run build`
- Output Directory: `dist`
- Root Directory: der Ordner mit dieser `package.json`

Nach dem Import des Git-Repositories in Vercel werden diese Einstellungen automatisch aus der Konfiguration übernommen. Kein eigener Node-Server und keine Umgebungsvariablen erforderlich.

Alternativ direkt aus diesem Projektordner deployen:

```sh
npx vercel
```

Beim ersten Aufruf mit dem Vercel-Konto anmelden und ein Projekt auswählen oder erstellen. Für die Produktionsbereitstellung anschließend `npx vercel --prod` verwenden.

## Bilder

Lokal gespeicherte Stimmungsbilder von Unsplash:

- Wohnraum: https://images.unsplash.com/photo-1600210492486-724fe5c67fb0
- Architektur: https://images.unsplash.com/photo-1503387762-592deb58ef4e

Logo: selbst erstelltes SVG, an das Hausmotiv der Visitenkarte angelehnt. Systemschriften, keine extern geladenen Schriftarten, keine Tracking-Skripte.
