/*Visualizzare in pagina 5 numeri casuali. Da lì parte un timer di 30 secondi.
Dopo 30 secondi i numeri scompaiono e appaiono invece 5 input in cui l'utente deve inserire i numeri che ha visto precedentemente, nell'ordine che preferisce.

Dopo che sono stati inseriti i 5 numeri, il software dice quanti e quali dei numeri da indovinare sono stati individuati.

NOTA: non è importante l'ordine con cui l'utente inserisce i numeri, basta che ne indovini il più possibile.
_____________________________________________________________________ */

// 1. SELEZIONE ELEMENTI DAL DOM
    // prendo il box del countdown dove mostrerò i secondi che mancano
    const myCountdown = document.getElementById("countdown");

    // prendo la lista <ul> dove inserire i numeri casuali generati
    const myNumbersList = document.getElementById("numbers-list");

    // prendo il form con gli input delle risposte dell’utente
    const myForm = document.getElementById("answers-form");

    // prendo il gruppo degli input (tutti gli <input> dentro #input-group)
    const myInputs = document.querySelectorAll("#input-group input");

    // prendo il messaggio per eventuali errori o feedback all’utente
    const myMessage = document.getElementById("message");



// funzione che genera un numero intero casuale in un range [min, max]
function generaNumeri(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
    // test della funzione: stampo un numero random tra 1 e 50
    console.log(generaNumeri(1, 50));
    

// funzione che genera un array di tot numeri in un range


// mi creo un array vuoto di partenza


// ciclo l'array creato FINO CHE è più corto di numberElements


// genero un numero random in un range


// verifico se nuovoNumero è già incluso nell'array creato


// SE NON è vero


// lo pusho nell'array creato


// ritorno l'array creato
