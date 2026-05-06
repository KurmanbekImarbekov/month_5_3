const Cart = ({ items }) => {
  return (
    <section className="cart-section">
      <h2>Корзина</h2>

      {items.length === 0 ? (
        <p className="cart-empty">Список пока пуст.</p>
      ) : (
        <div className="cart-list">
          {items.map((item, index) => (
            <div className="cart-item" key={`${item.id}-${index}`}>
              <img src={item.img} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <p>{item.brand}</p>
                <p>{item.price}$</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Cart;
