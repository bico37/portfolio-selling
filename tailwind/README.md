# Tailwind-Build

Die Seite nutzt ein vorgebautes Stylesheet (`assets/css/tailwind.css`) statt des Tailwind-Play-CDN.
Es gibt bewusst keine `package.json` / `node_modules` im Repo.

## Neu bauen

Immer aus dem Repo-Root ausführen (Content-Pfade sind relativ zum Arbeitsverzeichnis):

```
npx tailwindcss@3.4.17 -c tailwind/tailwind.config.js -i tailwind/input.css -o assets/css/tailwind.css --minify
```

Nach jeder Änderung an Tailwind-Klassen in HTML oder `assets/js/*.js` neu bauen und `assets/css/tailwind.css` mit committen.

Hinweise:
- Standard-Theme, keine Plugins (wie beim CDN).
- Am Ende von `input.css` steht ein `prefers-reduced-motion`-Block.
- Klassen, die per JS zusammengesetzt werden (z. B. `'bg-' + farbe`), erkennt der Scanner nicht; vollständige Klassennamen verwenden.
