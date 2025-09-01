// Crea una lista di email di invitati ad una festa.
// Chiedi all’utente la sua email,
// controlla che sia nella lista di chi può accedere,
// stampa un messaggio appropriato sull’esito del controllo, utilizzando un ciclo for.

const invitedEmails = [
    "mario.rossi@gmail.com",
    "luigi.bianchi@gmail.com",
    "anna.verdi@gmail.com",
    "chiara.neri@gmail.com",
    "francesco.rossi@gmail.com",
    "martina.colombo@gmail.com",
    "giorgio.ferrari@gmail.com",
    "laura.galli@gmail.com"
];

const userEmail = prompt("Inserisci la tua email:");

let found = false;

for (let i = 0; i < invitedEmails.length; i++) {
    if (userEmail === invitedEmails[i]) {
        found = true;
        break;
    }
}

if (found) {
    console.log("Benvenuto alla festa");
} else {
    console.log("Mi dispiace, non sei nella lista");
}
