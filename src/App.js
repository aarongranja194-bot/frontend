  import { useState } from "react";

function App() {
  const [panier, setPanier] = useState([]);

  const produits = [
    { id: 1, nom: "T-shirt", prix: 20 },
    { id: 2, nom: "Casquette", prix: 15 },
    { id: 3, nom: "Chaussures", prix: 50 }
  ];

  const ajouterAuPanier = (produit) => {
    setPanier([...panier, produit]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Bienvenue sur ma boutique</h1>
      <p>Articles dans le panier : {panier.length}</p>

      <h2>Nos produits</h2>

      {produits.map((p) => (
        <div
          key={p.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
            width: "200px"
          }}
        >
          <h3>{p.nom}</h3>
          <p>Prix : {p.prix} €</p>
          <button onClick={() => ajouterAuPanier(p)}>
            Ajouter au panier
          </button>
        </div>
      ))}

      <h2>Panier</h2>

      {panier.length === 0 ? (
        <p>Votre panier est vide</p>
      ) : (
        panier.map((item, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #aaa",
              padding: "10px",
              marginBottom: "10px",
              width: "200px",
              background: "#f9f9f9"
            }}
          >
            <h4>{item.nom}</h4>
            <p>Prix : {item.prix} €</p>
            <button
              onClick={() => {
                const nouveauPanier = panier.filter((_, i) => i !== index);
                setPanier(nouveauPanier);
              }}
            >
              Supprimer
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;