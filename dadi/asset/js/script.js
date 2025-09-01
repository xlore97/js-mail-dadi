// Generare un numero random da 1 a 6, sia per il giocatore sia per il computer.
// Stabilire il vincitore, in base a chi fa il punteggio più alto.

// Prima di partire a scrivere codice poniamoci qualche domanda:
// Che ci sia un array da qualche parte?
// Se dobbiamo confrontare qualcosa che "cosa" ci serve?

const playerNumber = Math.floor(Math.random() * 6) + 1;

const computerNumber = Math.floor(Math.random() * 6) + 1;

if (playerNumber > computerNumber) {
    console.log("Hai vinto! Numero del giocatore", playerNumber, "Numero del computer", computerNumber);
} else if (playerNumber < computerNumber) {
    console.log("Ha vinto il computer, Numero del computer", computerNumber, "Numero del giocatore", playerNumber);
} else {
    console.log("Pareggio");
}
