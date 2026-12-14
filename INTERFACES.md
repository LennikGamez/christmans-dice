# Schnittstellenvertrag

Diese Datei wird von der Gruppe gemeinsam erstellt. Beginnt erst mit der Implementierung, wenn Model, View und Controller mit demselben Vertrag arbeiten können.

## Spielzustand

Legt fest, welche Daten den vollständigen Spielzustand beschreiben.

Zu klären sind mindestens:

- Punktestand beider Personen
- Person, die gerade am Zug ist
- Punkte des laufenden Zuges
- Werte der beiden Würfel
- laufendes oder beendetes Spiel
- Gewinnerin oder Gewinner

Dokumentiert die vereinbarte JavaScript-Struktur mit einem Beispielobjekt.

```js
gameModel = {
    players = [],
    currentPlayer = players[0],

}
```

## Model

Legt fest, wie ein neues Model erzeugt wird und welche öffentlichen Funktionen der Controller aufrufen darf.

Für jede Funktion werden Name, Parameter, Rückgabewert und Wirkung beschrieben.

```text
(name: getCurrentPlayer, parameter: , rückgabe: CurrentPlayer , Wirkung: ,)
```

Das Model enthält die Spielregeln und greift nicht auf die Webseite zu.

## View

Legt fest, welche Funktionen der Controller zum Anzeigen eines Spielzustands benötigt. Klärt außerdem, wie die View Klicks auf Würfeln, Halten und Neues Spiel an den Controller meldet.

```text
(name: würfeln, parameter: keine, rückgabe: {zahl1, zahl2}, Wirkung: ,)
(name: Halten, parameter: keine, rückgabe: Zugpunktzahl, Wirkung: ,)
(name: Neues Spiel starten, parameter: keine, rückgabe: , Wirkung: ,)
`

Die View verändert den Spielzustand nicht und entscheidet nicht über Spielregeln.

## Controller

Beschreibt für jedes Ereignis die Reihenfolge der Aufrufe.

```text
Ereignis Würfeln:
1. aktueller Spieler suchen currentPlayer = model.getCurrentPlayer
2. Player Wurf aufrufen model.würfel(currentPlayer)

Ereignis Halten:
1. aktueller Spieler suchen currentPlayer = model.getCurrentPlayer
2. score = model.addCurrentScore(currentPlayer)
3. model.checkwinner(currentPlayer)
4. model.moveToNextPlayer()
5. return score

Ereignis Neues Spiel:
1. Reset players, model.resetPlayers()
2. currentPlayer = model.getRandomPlayer()
```

Der Controller verbindet Model und View. Er berechnet keine Würfelergebnisse.

## HTML-Elemente

Vereinbart die IDs aller Elemente, auf die die View zugreift.

```text
Zweck:                         ID:
Punktestand Spieler 1
Punktestand Spieler 2
Punkte des laufenden Zuges
Würfel 1
Würfel 2
Meldung
Button Würfeln
Button Halten
Button Neues Spiel
```

## Änderungen am Vertrag

Änderungen werden zuerst in der Gruppe besprochen. Danach wird diese Datei angepasst. Erst anschließend ändern die zuständigen Personen ihre Komponenten.
