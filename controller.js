// Verbindung zwischen Model und View
//
// Die Aufrufreihenfolge wird zuerst gemeinsam in INTERFACES.md vereinbart.
// Danach wird der Controller in diesem Feature-Branch umgesetzt.

class GameController {
    constructor() {
        this.model = GameModel()
    }
    wuerfeln() {
        let player = this.model.getCurrentPlayer()
        let ergebnis = player.wuerfeln()

        return ergebnis
    }

    halten() {
        let player = this.model.getCurrentPlayer()
        let score = this.model.addCurrenPlayer(player)
        let won = this.model.checkWinner(player)

        this.model.moveToNextPlayer()

        return {"score": score, "won": won}
    }

    neuesSpiel(names){
        this.model.resetPlayers(names)

        return this.model.getRandomPlayer()
    }
}
