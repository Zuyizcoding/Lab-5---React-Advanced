import { useDispatch, useSelector } from "react-redux";
import {
  addItem,
  clearCart,
  removeItem,
  selectCartItems,
  selectCartTax,
  selectCartTotal,
} from "../store/cartSlice";

const sampleProducts = [
  { id: "react", name: "React Hoodie", price: 40 },
  { id: "redux", name: "Redux Mug", price: 15 },
  { id: "ts", name: "TypeScript Sticker Pack", price: 6 },
];

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const tax = useSelector(selectCartTax);

  return (
    <section className="card">
      <h3>Exercise 1.2 — Redux Toolkit Cart</h3>

      {/* Products Section */}
      <div className="cart-section">
        <h4 className="section-title">Available Products</h4>
        <div className="products">
          {sampleProducts.map((product) => (
            <button
              key={product.id}
              onClick={() => dispatch(addItem(product))}
              className="product-btn"
            >
              Add {product.name} <span className="price">${product.price}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Cart Items Section */}
      <div className="cart-section">
        <h4 className="section-title">Cart Items</h4>
        {items.length === 0 ? (
          <p className="empty-cart">
            No items yet. Add products above to get started.
          </p>
        ) : (
          <ul className="cart-items">
            {items.map((item) => (
              <li key={item.id} className="cart-item">
                <div className="item-info">
                  <span className="item-name">{item.name}</span>
                  <span className="item-qty">Qty: {item.quantity}</span>
                </div>
                <div className="item-controls">
                  <span className="item-price">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                  <div className="qty-controls">
                    <button
                      className="qty-btn"
                      onClick={() => dispatch(removeItem(item.id))}
                      aria-label="decrement"
                      title="Decrease quantity"
                    >
                      −
                    </button>
                    <button
                      className="qty-btn"
                      onClick={() => dispatch(addItem(item))}
                      aria-label="increment"
                      title="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Summary Section */}
      {items.length > 0 && (
        <div className="cart-summary">
          <div className="summary-row">
            <span>Subtotal:</span>
            <span className="summary-value">${total.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Tax (10%):</span>
            <span className="summary-value">${tax.toFixed(2)}</span>
          </div>
          <div className="summary-row total">
            <span>Total:</span>
            <span className="summary-value">${(total + tax).toFixed(2)}</span>
          </div>
          <button onClick={() => dispatch(clearCart())} className="clear-btn">
            Clear cart
          </button>
        </div>
      )}
    </section>
  );
}
