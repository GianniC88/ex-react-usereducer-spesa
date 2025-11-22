import { useReducer } from "react";


function cartReducer(addedProducts, action) {
  switch (action.type) {
    // Logica per aggiungere un prodotto
    case 'ADD_ITEM':
      const addedProduct = addedProducts.find(p => p.name === action.payload.name);

      //const isProductAdd = addedProducts.some(p => p.name === product.name)
      if (addedProduct) {
        action.payload.quantity = addedProduct.quantity + 1;
      } else {
        return [...addedProducts, { ...action.payload, quantity: 1 }];
      }

    case 'UPDATE_QUANTITY':
      // Logica per aggiornare la quantità

      if (action.payload.quantity < 1 || isNaN(action.payload.quantity)) {
        return addedProducts;
      } return addedProducts.map(p => p.name === action.payload.name ? { ...p, quantity: action.payload.quantity } : p);
    // Logica per rimuovere un prodotto
    case 'REMOVE_ITEM':
      return addedProducts.filter(p => p.name !== action.payload)
    default:
      return state;
  }
}



function App() {

  const products = [
    { name: 'Mela', price: 0.5 },
    { name: 'Pane', price: 1.2 },
    { name: 'Latte', price: 1.0 },
    { name: 'Pasta', price: 0.7 },
  ];

  //const [addedProducts, setAddedProducts] = useState([])
  const [addedProducts, dispatchCart] = useReducer(cartReducer, [])
  console.log(addedProducts);

  //const updateProductQuantity = (name, quantity) => {
  //if (quantity < 1 || isNaN(quantity)) {
  //return
  //}
  //setAddedProducts(curr =>
  //curr.map(p => p.name === name ? { ...p, quantity } : p)
  //);
  //}


  //const addToCart = product => {
  //const isProductAdd = addedProducts.some(p => p.name === product.name)
  // const addedProduct = addedProducts.find(p => p.name === product.name)
  //   if (addedProduct) {
  //     updateProductQuantity(addedProduct.name, addedProduct.quantity + 1)
  //     return
  //   }

  //setAddedProducts(curr => [...curr, { ...product, quantity: 1 }])
  //}

  //const removeProductCart = product => {
  //setAddedProducts(curr => curr.filter(p => p.name !== product.name))
  //}

  const totalCart = addedProducts.reduce((acc, p) => acc + (p.price * p.quantity), 0)

  return (

    <>
      <h1>Prodotti della lista</h1>
      <ul>
        {products.map((p, i) => (
          <li key={i}>
            <p>{p.name} ({p.price.toFixed(2)}€)</p>
            <button onClick={() => dispatchCart({ type: 'ADD_ITEM', payload: p })}>Aggiungi al carrello</button>
          </li>
        ))}
      </ul>
      {addedProducts.length > 0 && (<>
        <h2>Carrello</h2>
        <ul>
          {addedProducts.map((p, i) => (
            <li key={i}>
              <p>
                <input type="number" value={p.quantity} onChange={e => dispatchCart({ type: 'UPDATE_QUANTITY', payload: { name: p.name, quantity: parseInt(e.target.value) } })} />
                <span>x {p.name} ({p.price.toFixed(2)}€)</span>
              </p>
              <button onClick={() => dispatchCart({ type: 'REMOVE_ITEM', payload: p.name })}>Rimuovi dal carrello</button>
            </li>
          ))}
          <h2>Totale: {totalCart.toFixed(2)}€</h2>
        </ul>
      </>)}
    </>

  )

}
export default App


/*📌 Milestone 1: Mostrare la lista dei prodotti
1. Parti dall’array products fornito:
const products = [
  { name: 'Mela', price: 0.5 },
  { name: 'Pane', price: 1.2 },
  { name: 'Latte', price: 1.0 },
  { name: 'Pasta', price: 0.7 },
];
Crea un componente che mostra la lista dei prodotti.
Per ogni prodotto, mostra:
Nome
Prezzo

Obiettivo: Vedere un elenco leggibile di tutti i prodotti con nome e prezzo.

📌 Milestone 2: Aggiungere prodotti al carrello
Aggiungi uno stato locale addedProducts (inizialmente un array vuoto) per rappresentare i prodotti nel carrello.
Per ogni prodotto della lista, aggiungi un bottone "Aggiungi al carrello":
Al click del bottone, usa una funzione addToCart per:
Aggiungere il prodotto al carrello se non è già presente, con una proprietà quantity = 1.
Se il prodotto è già nel carrello, ignora l’azione.
Sotto alla lista dei prodotti, mostra una lista dei prodotti nel carrello se addedProducts contiene almeno un elemento.
Per ogni prodotto nel carrello, mostra:
Nome
Prezzo
Quantità

Obiettivo: L’utente può aggiungere prodotti al carrello e vedere una lista dei prodotti aggiunti.

📌 Milestone 3: Modificare il carrello
Al click successivo del bottone "Aggiungi al carrello", se il prodotto è già presente:
Usa una funzione updateProductQuantity per incrementare la proprietà quantity del prodotto esistente.
Per ogni prodotto nel carrello, aggiungi un bottone "Rimuovi dal carrello":
Al click, usa una funzione removeFromCart per rimuovere il prodotto dal carrello.
Sotto alla lista del carrello, mostra il totale da pagare:
Calcola il totale moltiplicando il prezzo per la quantità di ogni prodotto e somma tutti i risultati.
Obiettivo: Gestire l’aggiunta, la rimozione e il calcolo del totale del carrello in modo dinamico.

🎯 Bonus 1: Modifica dinamica delle quantità
Al posto di mostrare solo il numero quantity, usa un input di tipo number:
Quando l’utente modifica il valore dell’input, usa la funzione updateProductQuantity per aggiornare la quantità del prodotto.
Migliora la funzione updateProductQuantity per gestire:
Numeri decimali: Forza la quantità a essere un numero intero.
Valori inferiori a 1: Non permettere quantità negative o pari a zero.
Obiettivo: Consentire una modifica precisa e dinamica delle quantità direttamente nel carrello.

🎯 Bonus 2: Usare useReducer per gestire lo stato del carrello
Sostituisci useState con useReducer per gestire lo stato del carrello.

Configura il reducer con queste azioni:

ADD_ITEM: Aggiunge un nuovo articolo al carrello con quantity = 1.
REMOVE_ITEM: Rimuove un articolo specifico dal carrello.
UPDATE_QUANTITY: Modifica la quantità di un articolo esistente nel carrello, assicurandoti di gestire i casi limite (es. valori negativi).
La struttura del reducer potrebbe essere:

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM':
      // Logica per aggiungere un prodotto
      break;
    case 'REMOVE_ITEM':
      // Logica per rimuovere un prodotto
      break;
    case 'UPDATE_QUANTITY':
      // Logica per aggiornare la quantità
      break;
    default:
      return state;
  }
}
Inizializza lo stato con un array vuoto e usa useReducer per gestire le azioni del carrello.
Obiettivo: Migliorare la struttura del codice utilizzando un approccio più scalabile e organizzato.

*/