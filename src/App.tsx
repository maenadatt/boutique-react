import { useState } from "react";
import "./style.css";
import { catalogue } from "./catalogue.ts";
import { formatPrix } from "./outils.ts";
import { ajouterAuPanier, retirerDuPanier, nombreArticles, totalPanier } from "./panier.ts";
import type { LignePanier } from "./types.ts";

export default function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("toutes");

  const produits = catalogue.filter(
    (p) =>
      (categorie === "toutes" || p.categorie === categorie) &&
      p.nom.toLowerCase().includes(recherche.trim().toLowerCase())
  );

  return (
    <>
      <header className="entete">
        <h1>Mini-boutique</h1>
        <p>Panier : <span id="compteur">{nombreArticles(panier)}</span> article(s)</p>
      </header>
      <main className="page">
        <section>
          <div className="filtres">
            <input type="search" id="recherche" className="recherche"
              placeholder="Rechercher un produit"
              value={recherche} onChange={(e) => setRecherche(e.target.value)} />
            <select id="filtre-categorie" value={categorie}
              onChange={(e) => setCategorie(e.target.value)}>
              <option value="toutes">Toutes les catégories</option>
              <option value="vetements">Vêtements</option>
              <option value="chaussures">Chaussures</option>
              <option value="accessoires">Accessoires</option>
              <option value="maison">Maison</option>
            </select>
          </div>
          <div id="catalogue" className="grille">
            {produits.length === 0 && <p>Aucun produit ne correspond à votre recherche.</p>}
            {produits.map((p) => (
              <article className="carte" key={p.id}>
                <h3>{p.nom}</h3>
                <p className="prix">{formatPrix(p.prix)}</p>
                <button type="button" disabled={p.stock === 0}
                  onClick={() => setPanier(ajouterAuPanier(panier, p))}>
                  {p.stock === 0 ? "Épuisé" : "Ajouter au panier"}
                </button>
              </article>
            ))}
          </div>
        </section>
        <aside className="panier">
          <h2>Mon panier</h2>
          <ul id="lignes-panier">
            {panier.map((l) => (
              <li key={l.produit.id}>
                {l.quantite} x {l.produit.nom} : {formatPrix(l.produit.prix * l.quantite)}
                <button type="button"
                  onClick={() => setPanier(retirerDuPanier(panier, l.produit.id))}>
                  Retirer
                </button>
              </li>
            ))}
          </ul>
          <p className="total">Total : <strong id="total">{formatPrix(totalPanier(panier))}</strong></p>
        </aside>
      </main>
    </>
  );
}
