import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../redux/CartSlice";

const products = [
  // Air Purifying Plants
  {
    id: 1,
    name: "Snake Plant",
    price: 499,
    category: "Air Purifying Plants",
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 2,
    name: "Peace Lily",
    price: 599,
    category: "Air Purifying Plants",
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 3,
    name: "Spider Plant",
    price: 399,
    category: "Air Purifying Plants",
    image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=500&q=80"
  },

  // Succulents
  {
    id: 4,
    name: "Aloe Vera",
    price: 449,
    category: "Succulents",
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 5,
    name: "Jade Plant",
    price: 499,
    category: "Succulents",
    image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 6,
    name: "Echeveria",
    price: 349,
    category: "Succulents",
    image: "https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?auto=format&fit=crop&w=500&q=80"
  },

  // Tropical Plants
  {
    id: 7,
    name: "Monstera",
    price: 899,
    category: "Tropical Plants",
    image: "https://images.unsplash.com/photo-1614594576260-ec2e9b8b4a2b?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 8,
    name: "Areca Palm",
    price: 799,
    category: "Tropical Plants",
    image: "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 9,
    name: "Calathea",
    price: 699,
    category: "Tropical Plants",
    image: "https://images.unsplash.com/photo-1598880940080-ff9a29891b85?auto=format&fit=crop&w=500&q=80"
  }
];

function ProductList() {
  const dispatch = useDispatch();

  const cartItems = useSelector(state => state.cart.items);

  const categories = [...new Set(products.map(product => product.category))];

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="product-page">

      <div className="navbar">
        <h2>Paradise Nursery</h2>

        <div className="nav-links">
          <a href="/">Home</a>
          <a href="#plants">Plants</a>
          <a href="/cart">Cart 🛒 ({cartCount})</a>
        </div>
      </div>

      <h1 id="plants">Our Houseplants</h1>

      {categories.map(category => (
        <section className="category" key={category}>
          <h2>{category}</h2>

          <div className="product-grid">
            {products
              .filter(product => product.category === category)
              .map(product => {
                const isAdded = cartItems.some(
                  item => item.id === product.id
                );

                return (
                  <div className="product-card" key={product.id}>

                    <img
                      src={product.image}
                      alt={product.name}
                    />

                    <h3>{product.name}</h3>

                    <p>₹{product.price}</p>

                    <button
                      disabled={isAdded}
                      onClick={() => dispatch(addToCart(product))}
                    >
                      {isAdded ? "Added to Cart" : "Add to Cart"}
                    </button>

                  </div>
                );
              })}
          </div>
        </section>
      ))}
    </div>
  );
}

export default ProductList;