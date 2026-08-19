import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  updateQuantity,
  removeItem,
} from "../redux/CartSlice";

function CartItem() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cartItems = useSelector(state => state.cart.items);

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    alert("Coming Soon!");
  };

  const handleContinueShopping = () => {
  window.location.href = "/";
};

  return (
    <div className="cart-page">

      <div className="navbar">
        <h2>Paradise Nursery</h2>

        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/plants">Plants</a>
          <a href="/cart">Cart 🛒</a>
        </div>
      </div>

      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div>
          <h2>Your cart is empty.</h2>

          <a href="/plants">
            <button
  className="continue-button"
  onClick={() => navigate("/plants")}
>
  Continue Shopping
</button>
          </a>
        </div>
      ) : (
        <>
          {cartItems.map(item => (
            <div className="cart-item" key={item.id}>

              <img
                src={item.image}
                alt={item.name}
              />

              <div>
                <h3>{item.name}</h3>

                <p>
                  Unit Price: ₹{item.price}
                </p>

                <p>
                  Total: ₹{item.price * item.quantity}
                </p>
              </div>

              <div className="quantity-controls">

                <button
                  onClick={() =>
                    dispatch(decreaseQuantity(item.id))
                  }
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() =>
                    dispatch(increaseQuantity(item.id))
                  }
                >
                  +
                </button>

              </div>

              <button
                className="delete-button"
                onClick={() =>
                  dispatch(removeFromCart(item.id))
                }
              >
                Delete
              </button>

            </div>
          ))}

          <h2>
            Total Cart Amount: ₹{totalAmount}
          </h2>

          <button
            className="checkout-button"
            onClick={handleCheckout}
          >
            Checkout
          </button>

          <a href="/plants">
            <button className="continue-button">
              Continue Shopping
            </button>
          </a>
        </>
      )}

    </div>
  );
}

export default CartItem;