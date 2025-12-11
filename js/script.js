/*Visualizzare in pagina 5 numeri casuali. Da lì parte un timer di 30 secondi.
Dopo 30 secondi i numeri scompaiono e appaiono invece 5 input in cui l'utente deve inserire i numeri che ha visto precedentemente, nell'ordine che preferisce.

Dopo che sono stati inseriti i 5 numeri, il software dice quanti e quali dei numeri da indovinare sono stati individuati.

NOTA: non è importante l'ordine con cui l'utente inserisce i numeri, basta che ne indovini il più possibile.
_____________________________________________________________________________________________________________________________________________
_____________________________________________________________________________________________________________________________________________ */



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

//************************************************************************* */

// 2. funzione che genera un numero intero casuale in un range [min, max]
function generaNumeri(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
    // test della funzione: stampo un numero random tra 1 e 50
    console.log(generaNumeri(1, 50));

//************************************************************************* */    

// 3. funzione che genera un array di tot numeri in un range
function generaArrayUnico(min, max, quantitaNumeri) {

    // A. preparo un array vuoto di partenza dove inserire i numeri generati
    let numeriGenerati = [];


        // B. ciclo l'array creato FINO CHE è più corto di numberElements
        while (numeriGenerati.length < quantitaNumeri) {


            // C. genero un numero random in un range (usando la funzione già scritta sopra)
            const nuovoNumero = generaNumeri(min, max);


                // D. verifico se nuovoNumero è già incluso nell'array creato
                // E. SE NON è vero
                if (!numeriGenerati.includes(nuovoNumero)) {

                    // F. lo pusho nell'array creato
                    numeriGenerati.push(nuovoNumero);

                }


        }

                        // G. ritorno l'array creato
                        return numeriGenerati;


 }

//  test
console.log(generaArrayUnico(1, 50, 5));

//************************************************************************* */  

//4. AVVIO DEL GIOCO 
const cinqueNumeriGenerati = generaArrayUnico(1, 50, 5); 

 //creo ciclo for per scorrere cinqueNumeriGenerati (i 5 numeri generati) uno alla volta e trasformarli in <li> dentro la <ul>
 for (let i = 0; i < cinqueNumeriGenerati.length; i++) {

    const nuovoLi = document.createElement("li"); //creo un <li>

    nuovoLi.innerText = cinqueNumeriGenerati [i]; //scrivo il numero dentro

    myNumbersList.appendChild(nuovoLi); // aggiungo <li> alla <ul>
 }

 //************************************************************************* */  

 //5. COUNTDOWN : parte da 30 e va a 0, poi nasconde numeri e mostra il form
    // A. preparo i secondi di partenza (30)
    let seconds = 30;
    myCountdown.innerText = seconds--;

    // B. imposto l'intervallo in cui deve avvenire il conteggio
    const intervalId = setInterval(function() {
        
        //C. SE sono alla fine
        if (seconds === 0) {

            //allora stampo messaggio finale e fermo l'esecuzione
            myCountdown.innerText = "Tempo scaduto!";
            clearInterval(intervalId); //stop al timer

            // nascondo i numeri, mostro il form
            myNumbersList.classList.add("d-none");
            myForm.classList.remove("d-none");
        } else {
            myCountdown.innerText = seconds--;
        }
    }, 1000 ); 


// 6. QUANDO INVIO IL FORM → leggo i numeri, confronto, mostro esito
myForm.addEventListener("submit", function (event) {
  event.preventDefault(); // evito il refresh della pagina

  // A) leggo i 5 numeri inseriti dall'utente e li salvo in un array
  const numeriUtente = [];
  for (let i = 0; i < myInputs.length; i++) {
    const valoreLetto = Number(myInputs[i].value); // trasformo in numero
    numeriUtente.push(valoreLetto);               // lo metto nell'array
  }

  // B) calcolo quali numeri sono stati indovinati (ordine NON importa)
  const indovinati = [];

  for (let i = 0; i < numeriUtente.length; i++) {
    const numeroCorrente = numeriUtente[i];

    // se è tra quelli corretti e non l'ho già contato, lo aggiungo
    if (cinqueNumeriGenerati.includes(numeroCorrente)
      && !indovinati.includes(numeroCorrente)) {
      indovinati.push(numeroCorrente);
    }
  }

   // C) OUTPUT 
  if (indovinati.length > 0) {
    myMessage.innerText = "Hai indovinato " + indovinati.length +
                          " numeri. Eccoli: " + indovinati.join(", ");
  } else {
    myMessage.innerText = "Non hai indovinato nessun numero.";
  }
});
