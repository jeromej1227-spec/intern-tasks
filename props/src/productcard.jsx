function ProductCard(props) {
  return (
    <div>
      <img src={props.image} alt={props.title} width="150" />
      <h2>{props.title}</h2>
      <h3>₹{props.price}</h3>
    </div>
  );
}
export default ProductCard;