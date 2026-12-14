# Christmas Dice

Christmas Dice ist ein Würfelspiel für zwei Personen an einem Rechner. Ziel ist es, zuerst 50 Punkte zu erreichen.

## Spielregeln

1. Spieler 1 beginnt.
2. Im eigenen Zug werden zwei Würfel geworfen.
3. Zeigt keiner der Würfel eine Eins, wird die Summe beider Würfel zu den Punkten des laufenden Zuges addiert.
4. Zeigt mindestens ein Würfel eine Eins, verfallen die Punkte des laufenden Zuges. Danach ist die andere Person an der Reihe.
5. Mit **Halten** werden die Punkte des laufenden Zuges zum Gesamtstand addiert. Danach wechselt der Zug.
6. Wer durch **Halten** mindestens 50 Punkte erreicht, gewinnt.
7. Nach dem Spiel sind **Würfeln** und **Halten** gesperrt. **Neues Spiel** setzt alle Werte zurück.

Beispiel: Spieler 1 würfelt eine Vier und eine Fünf. Im laufenden Zug stehen damit neun Punkte. Beim nächsten Wurf fällt eine Zwei und eine Drei. Der Zug steht jetzt bei 14 Punkten. Spieler 1 kann die 14 Punkte halten oder weiterwürfeln. Fällt beim nächsten Wurf eine Eins, gehen die 14 Punkte verloren.

## Dateien

- `model.js` enthält Spielzustand und Regeln.
- `view.js` liest Eingaben aus der Seite und zeigt den Zustand an.
- `controller.js` verbindet die Buttons mit Model und View.
- In `INTERFACES.md` hält die Gruppe ihre gemeinsam vereinbarten Schnittstellen fest.
- `tests/model.test.js` enthält die Tests für die Spielregeln.

## Starten

Das Spiel verwendet nur HTML, CSS und JavaScript. Öffnet `index.html` im Browser.

Wenn der Browser lokale Skripte blockiert, startet im Projektordner einen kleinen Webserver:

```bash
python3 -m http.server 8000
```

Danach ist das Spiel unter `http://localhost:8000` erreichbar.

## Arbeitsregel

Bevor jemand mit der Implementierung beginnt, muss die Gruppe ihre Schnittstellen absprechen und in `INTERFACES.md` festhalten. Das Grundgerüst gibt keine Methodennamen oder HTML-IDs vor.
