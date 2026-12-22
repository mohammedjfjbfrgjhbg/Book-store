function ProductInfo() {
  const name = "Ordinateur portable";
  const price = 7500;
  const quantity = 10;

  return (
    <div>
      <h2>Informations du produit</h2>
      <p>Nom: {name}</p>
      <p>Prix: {price} MAD</p>
      <p>Quantité: {quantity}</p>
    </div>
  );
}
export default ProductInfo;
