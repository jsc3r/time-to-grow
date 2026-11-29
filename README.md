# time-to-grow

**Copyright © 2026 jsc3r. All rights reserved.** Der Quellcode ist öffentlich einsehbar. Für den eigenen Betrieb, die Weitergabe oder die Veröffentlichung von Änderungen ist eine vorherige Genehmigung erforderlich, soweit das Gesetz oder die GitHub-Nutzungsbedingungen diese Nutzung nicht bereits erlauben. Für Drittanbieterkomponenten gelten deren eigene Lizenzen.

Astro-Einseiter mit visuellem TinaCMS-Editor und direktem FormPost-Versand. Das Projekt startet als Vorschau mit Beispieltexten, deaktiviertem Formular und `noindex` für die Website. Das Motiv ist ein KI-generiertes Stillleben.

## Lokal öffnen

Node.js 24 und npm installieren. Im Projektordner ausführen

```sh
npm install
npm run dev
```

- Homepage unter `http://localhost:4321/`.
- TinaCMS unter `http://localhost:4321/admin/`. Lokal auf **Enter Edit Mode** klicken. Die Startseite öffnet sich im visuellen Editor. Klicks auf markierte Texte öffnen die zugehörigen Felder. Lokales Speichern bearbeitet `src/content/startseite/home.json`.
- Ein lokaler Produktionsbuild ohne Cloud-Konto ist mit `npm run build:local` möglich. `npm start` startet den dabei gebauten Node-Server. Die Tina-Admin-Oberfläche verwendet bei diesem Build die lokale Tina-API. Zum Bearbeiten daher `npm run dev` verwenden.

## Veröffentlichen

1. Die Beispielinhalte in Tina ersetzen. Fotos können im Projekt unter `public/` ausgetauscht werden. Die echten Angaben in `src/pages/impressum.astro` und die fertigen Datenschutzhinweise in `src/pages/datenschutz.astro` eintragen.
2. Ein GitHub-Repository anlegen, das Projekt hochladen und mit TinaCloud verbinden. Den Live-Zweig freigeben und der Hebamme Zugang geben. Der Tina-Editor speichert Inhaltsänderungen als Commits. Die generierten Dateien unter `tina/__generated__` und `public/admin` werden beim Build erzeugt.
3. Das Repository mit Cloudflare Workers Builds verbinden. In den **Build-Variablen** `DEPLOY_ADAPTER=cloudflare`, `PUBLIC_TINA_CLIENT_ID`, `TINA_TOKEN` und bei Bedarf `GITHUB_BRANCH` setzen. `TINA_TOKEN` als Secret hinterlegen. Build-Befehl `npm run build`, Deploy-Befehl `npm run deploy`. Die Website-Domain als Custom Domain des Workers einrichten. Bei gemeinsamer Domain für Website und E-Mail müssen die Mail-DNS-Einträge erhalten bleiben.
4. Im FormPost-Konto ein Formular mit der späteren Website-Domain und dem beruflichen Empfängerpostfach anlegen. Dort den Auftragsverarbeitungsvertrag und die angebotenen Datenschutzhinweise prüfen. Das Projekt verwendet die mitgelieferte Bestätigungsseite von FormPost. Die echte Formular-URL im Cloudflare-Build als `FORMPOST_URL` setzen.
5. Sobald Inhalte, Rechtstexte, Postfach und Verarbeitung geklärt sind, `SITE_LIVE=true` als Build-Variable setzen und neu bereitstellen. Ein Live-Build bricht bei fehlender oder ungültiger FormPost-URL ab. Zuerst im FormPost-Dashboard und dann auf der endgültigen Website mit erfundenen Kontaktdaten testen. Eingang im beruflichen Postfach prüfen. Der Free-Tarif bindet das Formular an die eingestellte Domain und versendet bis zu zehn Benachrichtigungen am Tag.

[TinaCMS auf Cloudflare Workers](https://tina.io/docs/tinacloud/deployment-options/cloudflare-workers) · [FormPost-Anleitung](https://www.formpost.eu/anleitung)
