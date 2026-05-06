const EveryPhone = ({ item, onAddToCart }) => {
  return (
    <div className="card">
      <img src={item.img} alt={item.name} />
      <h3>{item.name}</h3>
      <p>{item.price}$</p>
      <p>{item.brand}</p>
      <button onClick={() => onAddToCart(item)}>Добавить в корзину</button>
    </div>
  );
};

export default EveryPhone;
