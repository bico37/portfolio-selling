/** Tailwind v3 Konfiguration (entspricht den Defaults des früheren Play-CDN, keine Plugins).
 *  Content-Pfade werden relativ zum Arbeitsverzeichnis (Repo-Root) aufgelöst,
 *  daher den CLI-Befehl immer aus dem Repo-Root ausführen. */
module.exports = {
  content: [
    './index.html',
    './pages/**/*.html',
    './referenzen/**/*.html',
    './assets/js/**/*.js',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
