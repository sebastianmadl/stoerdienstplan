# Stördienstplan

Web-App zum Anzeigen der eigenen Stördienste aus dem Schichtplan und Eintragen in den Kalender (Apple, Samsung, Google).

Gelesen werden zwei Arten von Plänen: der Tagesplan (ein Blatt pro Servicestation, eine Zeile pro Tag und Schicht) und der Wochenplan (eine Zeile pro Kalenderwoche und Schicht, die Wochentage als Spalten).

**Link:** https://sebastianmadl.github.io/stoerdienstplan/

## So geht's

1. Link öffnen, **App starten** tippen und beim ersten Mal den Datenschutz-Hinweis akzeptieren
2. Die Schichtplan-Excel (.xlsx) auswählen. So findest du sie: im Windtranet bzw. im SharePoint nach „Schichtplan“ suchen, auf den jeweiligen Plan tippen und „In Dateien speichern“ wählen
3. Optional Servicestation wählen, dann Namen suchen oder aus der Liste wählen
4. Im Menü oben rechts **In Kalender eintragen** – alle kommenden Dienste werden als ganztägige Termine übernommen
   - iPhone: Datei öffnen → „Alle hinzufügen“
   - Samsung: Datei mit dem Samsung Kalender öffnen
   - Google Kalender (Android): einzelne Dienste über **+** eintragen

Die Excel wird nur lokal im Browser gelesen und nirgends hochgeladen. Plan und Name werden im Browser gespeichert, beim nächsten Öffnen muss man nichts neu laden. Unter **Datenschutz & Hinweise** lassen sich die Hinweise nachlesen. Im Menü oben rechts löscht **Daten löschen** alle lokal gespeicherten Daten inklusive Zustimmung, **App installieren** legt die App auf den Startbildschirm.

## Als App auf den Startbildschirm

- **iPhone:** Link in Safari öffnen → Teilen → **Zum Home-Bildschirm**
- **Android:** Link in Chrome öffnen → Menü ⋮ → **App installieren** bzw. **Zum Startbildschirm hinzufügen**

Die App startet dann im Vollbild und funktioniert auch ohne Internet, sobald der Plan einmal geladen ist.

## Datenschutz

Excel-Dateien und Kalenderexporte sind per `.gitignore` ausgeschlossen und dürfen nicht ins Repo.
