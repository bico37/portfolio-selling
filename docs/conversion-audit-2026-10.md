# Conversion-Audit & Umsetzung – Oktober 2026

Branch: `improve/conversion-audit` · OpenSpec-Change: `openspec/changes/improve-lead-conversion/`
Nicht deployed, nicht gepusht.

## Ausgangslage (Live-Site, 19.10.2026)

| Bereich | Befund (nachgeprüft) |
|---|---|
| Mobile | Header zeigt am Smartphone nur das Logo – kein Menü, kein CTA. Erster CTA liegt bei 833 px, also unter dem sichtbaren Bereich (812 px). Kontaktformular erst nach ~9.850 px. H1 läuft bei 375 px über (370 px Inhalt in 343 px Box). |
| Vertrauen | Hero-Mockup zeigt einen Platzhalter mit Fake-Button „Produkt ansehen“ und das Badge „Neue Anfragen – Steigend 📈“ – eine Ergebnisbehauptung ohne Beleg. Echte Arbeit erst drei Screens tiefer. |
| Anfrageprozess | Paket-Buttons führen alle zum selben Formular, dessen Auswahl nicht zu den Paketnamen passt. Kein Telefonfeld, Labels nicht mit Feldern verknüpft. Hinweis „Keine Weitergabe an Dritte“ widerspricht dem Versand über Formspree. Telefonnummer nirgends sichtbar (nur im JSON-LD). |
| Einwände | Keine Antworten auf typische Fragen (laufende Kosten, Selbstpflege, Ablauf) vor dem Formular. |
| Lokale SEO | Title/H1 ohne „Webdesign“ und „Linz“. JSON-LD-Koordinaten zeigen auf das Linzer Zentrum statt auf die Adresse. `/index.html` und `/referenzen/x/` liefern Duplikate mit 200. |
| Performance | Tailwind-Play-CDN auf allen 8 Seiten (123 KB, CSS wird im Browser erzeugt, laut Tailwind nicht für Produktion). `body` bleibt unsichtbar, bis JavaScript läuft – ohne JS bleibt die Startseite leer. Lighthouse mobil: Performance 85, LCP 3,8 s (davon 1 s Render-Verzögerung). Fonts als TTF. Porträt unter dem Fold mit `fetchpriority="high"`. |
| Barrierefreiheit | Kein Skip-Link, kein `prefers-reduced-motion`, Kontrast von `text-slate-500/600` unter WCAG AA, dekorative Emojis/SVGs werden vorgelesen (Marquee doppelt). |
| Unterseiten | Success-Seite zeigt rohes Markdown (`**24 Stunden**`), ist nur per robots.txt gesperrt (noindex fehlt). Rechtsseiten ohne `<h1>`. Fitness-Konzept ohne Querverweise. LCP-Preload in allen Fallstudien mit falschem `imagesizes` (Hero wird doppelt geladen). |

## Umgesetzte Änderungen und warum sie Anfragen bringen können

### 1. Weg zur Anfrage verkürzt
- **Mobiler Header** mit „Anfrage“-Button und Menü (Startseite) bzw. „Anfrage“-Button (Fallstudien). *Warum:* Der Großteil lokaler KMU-Suchen passiert am Handy; bisher gab es dort keinen sichtbaren Weg zum Kontakt.
- **Hero gestrafft:** kürzerer Text, H1 passt auf 375 px, CTA jetzt über dem Fold. Darunter drei bereits vorhandene Zusagen: „Antwort innerhalb von 24 Stunden · Kostenlos & unverbindlich · Pakete ab 690 €“. *Warum:* Die Kernzusage und der Einstiegspreis senken die Hemmschwelle, bevor gescrollt wird.
- **Paket-Vorauswahl:** Jeder Paket-Button wählt im Formular das passende Anliegen vor; die Optionen entsprechen jetzt den Paketen (plus „Noch offen – bitte beraten“). *Warum:* Interessent muss die Entscheidung nicht wiederholen; du siehst sofort, um welches Paket es geht.
- **Formular:** optionales Telefonfeld („für Rückruf“), Hinweis was in die Nachricht gehört (Branche, bestehende Website, Umfang, Zeitrahmen). *Warum:* Qualifiziertere Anfragen, schnellere Erstantwort.
- **Direktkontakt** mit klickbarer Telefonnummer, E-Mail und Adresse unter dem Formular sowie auf der Success-Seite. *Warum:* Viele Inhaber:innen rufen lieber an; die Adresse in Linz stärkt lokales Vertrauen.

### 2. Vertrauen ohne erfundene Belege
- **Hero-Mockup zeigt jetzt die echte Website von Friseur Worbis** (verlinkt zur Fallstudie) statt Logo + Fake-Button. Das Badge sagt „Referenz – Friseur in Linz“ statt „Neue Anfragen steigend“.
- **„BELIEBT“ → „EMPFEHLUNG“** beim CMS-Paket (ohne Daten ist „beliebt“ eine Behauptung, „Empfehlung“ deine Einschätzung).
- **Neue Abschnitte „Ablauf“ (4 Schritte) und „Häufige Fragen“** – ausschließlich mit Fakten, die schon auf der Seite standen (Preise, Fußnoten, 24-h-Zusage, direkter Kontakt). Die SEO-Antwort sagt ehrlich, dass niemand Rankings garantieren kann.
- **Über-mich-Kacheln** „100% Fokus / Direct Line“ → „Linz, OÖ – für KMU in ganz Österreich“ und „Direkter Draht – ein Ansprechpartner vom Erstgespräch bis zum Livegang“.
- **Ehrlicher Datenschutzhinweis** am Formular (nennt Formspree, verlinkt die Datenschutzerklärung).
- Fitness-Konzept bekommt „Weitere Referenzen“, damit keine Fallstudie in einer Sackgasse endet.

### 3. Lokale SEO
- Title „Webdesign Linz & Webentwicklung für KMU | Bergmair.Digital“, neue Meta-Description mit Preisanker, Hero-Zeile „Webdesign & Webentwicklung aus Linz“.
- JSON-LD als `ProfessionalService` mit Gründer, Logo, Instagram (`sameAs`), Einzugsgebiet Linz/OÖ/Österreich; geratene Koordinaten entfernt.
- `vercel.json`: `/index.html` → `/` und Slash-Varianten → ohne Slash (308), Security-Header, Font-Caching.
- Success-Seite `noindex` (robots.txt-Sperre entfernt, damit Google das noindex lesen kann). Rechtsseiten mit `<h1>`, Canonical, Description, `lang="de-AT"`. Sitemap-Daten aktualisiert.

### 4. Performance & Barrierefreiheit
- **Tailwind kompiliert** (`assets/css/tailwind.css`, ~7,6 KB gzip statt 123 KB Script). CDN auf allen Seiten entfernt.
- **Fonts als WOFF2** (48 KB → 18 KB je Schnitt), 400/800 vorgeladen; GSAP per `defer`; Porträt lazy.
- **Seite auch ohne JavaScript sichtbar** (Einblenden nur mit JS, Fallback nach 2,5 s).
- Fallstudien: LCP-Preload passt jetzt zu `sizes` (kein Doppel-Download).
- Skip-Link, Formular-Labels, `autocomplete`, `prefers-reduced-motion` (GSAP, Marquee, Glow, Ping, Smooth-Scroll aus), dekorative Elemente `aria-hidden`, Kontrast kleiner Grautexte auf `slate-400`.

## Prüfung (lokal, 19.10.2026)

Screenshots alt (Live) vs. neu bei 375 px und 1440 px: gleiches Design, keine Styling-Verluste durch den CDN-Wechsel (Fallstudie/Impressum zu 99,6–99,9 % pixelgleich). Funktionen geprüft: Menü (Klick, Link, Escape), Paket-Vorauswahl, Labels, FAQ, Seite ohne JavaScript sichtbar, Reduced Motion, keine Konsolenfehler, keine Requests an cdn.tailwindcss.com, Fonts als WOFF2.

| Lighthouse | Performance alt → neu | Barrierefreiheit | LCP |
|---|---|---|---|
| Startseite mobil | 86 → 95 | 96 → 100 | 3,8 → 2,9 s |
| Startseite Desktop | 99 → 97 | 96 → 100 | 0,8 → 0,7 s |
| Friseur Worbis mobil | 89 → 97 | 96 → 100 | 3,3 → 2,4 s |
| Friseur Worbis Desktop | 100 → 100 | 96 → 100 | 0,7 → 0,5 s |

Neu = lokaler Python-Server ohne Kompression/HTTP2, Werte daher nur Richtwerte. „Best Practices“ lokal 77 wegen http-GoatCounter und fehlendem `/_vercel`-Script – nur lokal. Hauptwirkung am Handy: CTA jetzt bei 630 px statt 833 px (sichtbar ohne Scrollen).

## Bewusst NICHT geändert – bitte selbst prüfen

1. **Datenschutzerklärung unvollständig** (hohe Priorität, rechtlich): Formspree, GoatCounter, Vercel Web Analytics, cdnjs (GSAP) und das Prototyp-iframe (yellow-alive-prototype.vercel.app) fehlen; „Vercel / Netlify“ ist uneindeutig; PLZ/Ort fehlen. Rechtstext habe ich nicht verfasst.
2. **Telefonnummer +43 660 2512933** ist jetzt sichtbar (stand bisher nur im JSON-LD). Falls nicht gewünscht: in `index.html` und `pages/success.html` entfernen. Im Impressum fehlt sie weiterhin.
3. **„Kostenloses Mockup anfragen“** wurde zu „Eigenes Projekt besprechen“, weil das Mockup-Angebot sonst nirgends erklärt war. Falls du das Angebot wirklich machst: bewusst überall gleich kommunizieren.
4. **Orange CTA-Gradient** (Weiß auf orange-600 ≈ 3,6:1) liegt unter WCAG AA für normale Schrift. Nicht geändert, weil es die Markenfarbe ist; neue Buttons nutzen orange-700.
5. **Fitness-Konzept:** „Eigeninitiative, keine offizielle Website“ und „Fotos und Logos … mit freundlicher Genehmigung“ – bitte prüfen, ob beides so zutrifft.
6. **`vercel.json`** ist nur syntaktisch geprüft. Vor dem Merge eine Vercel-Preview öffnen und `/referenzen/friseur-worbis/` (→ 308) sowie alle Seiten testen.
7. Nach Klassenänderungen in HTML/JS CSS neu bauen: `npx tailwindcss@3.4.17 -c tailwind/tailwind.config.js -i tailwind/input.css -o assets/css/tailwind.css --minify` (siehe `tailwind/README.md`).
