import "./style.css";

export default function App() {
  return (
    <>
<header className="entete">
  <h1>Mini-boutique</h1>
  <p>Panier : <span id="compteur">0</span> article(s)</p>
</header>
<main className="page">
  <section>
    <div className="filtres">
      <input type="search" id="recherche" className="recherche" placeholder="Rechercher un produit" />
      <select id="filtre-categorie">
        <option value="toutes">Toutes les catégories</option>
        <option value="vetements">Vêtements</option>
        <option value="chaussures">Chaussures</option>
        <option value="accessoires">Accessoires</option>
        <option value="maison">Maison</option>
      </select>
    </div>
    <div id="catalogue" className="grille"></div>
  </section>
  <aside className="panier">
    <h2>Mon panier</h2>
    <ul id="lignes-panier"></ul>
    <p className="total">Total : <strong id="total">0 F CFA</strong></p>
  </aside>
</main>
    </>
  );
}