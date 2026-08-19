import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../redux/CartSlice";

const plants = [
  // Air Purifying Plants
  {
    id: 1,
    name: "Snake Plant",
    price: 499,
    category: "Air Purifying Plants",
    image:
      "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 2,
    name: "Peace Lily",
    price: 599,
    category: "Air Purifying Plants",
    image:
      "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 3,
    name: "Spider Plant",
    price: 399,
    category: "Air Purifying Plants",
    image:
      "https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 4,
    name: "Boston Fern",
    price: 549,
    category: "Air Purifying Plants",
    image:
      "https://images.unsplash.com/photo-1614594576260-ec2e9b8b4a2b?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 5,
    name: "Rubber Plant",
    price: 699,
    category: "Air Purifying Plants",
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 6,
    name: "ZZ Plant",
    price: 649,
    category: "Air Purifying Plants",
    image:
      "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=500&q=80",
  },

  // Succulents
  {
    id: 7,
    name: "Aloe Vera",
    price: 449,
    category: "Succulents",
    image:
      "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 8,
    name: "Jade Plant",
    price: 499,
    category: "Succulents",
    image:
      "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 9,
    name: "Echeveria",
    price: 349,
    category: "Succulents",
    image:
      "https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 10,
    name: "Haworthia",
    price: 379,
    category: "Succulents",
    image:
      "https://images.unsplash.com/photo-1531115087036-4e6f3a6a3a2a?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 11,
    name: "Zebra Plant",
    price: 429,
    category: "Succulents",
    image:
      "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 12,
    name: "String of Pearls",
    price: 529,
    category: "Succulents",
    image:
      "https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?auto=format&fit=crop&w=500&q=80",
  },

  // Tropical Plants
  {
    id: 13,
    name: "Monstera",
    price: 899,
    category: "Tropical Plants",
    image:
      "https://images.unsplash.com/photo-1614594576260-ec2e9b8b4a2b?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 14,
    name: "Areca Palm",
    price: 799,
    category: "Tropical Plants",
    image:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 15,
    name: "Calathea",
    price: 699,
    category: "Tropical Plants",
    image:
      "https://images.unsplash.com/photo-1598880940080-ff9a29891b85?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 16,
    name: "Bird of Paradise",
    price: 999,
    category: "Tropical Plants",
    image:
      "https://images.unsplash.com/photo-1597055181300-9f1f6e0e9e0f?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 17,
    name: "Philodendron",
    price: 749,
    category: "Tropical Plants",
    image:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 18,
    name: "Croton",
    price: 599,
    category: "Tropical Plants",
    image:
      "https://images.unsplash.com/photo-1598880940080-ff9a29891b85?auto=format&fit=crop&w=500&q=80",
  },
];

function ProductList() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);

  const [addedToCart, setAddedToCart] = useState({});

  const categories = [
    "Air Purifying Plants",
    "Succulents",
    "Tropical Plants",
  ];

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));

    setAddedToCart((previous) => ({
      ...previous,
      [plant.name]: true,
    }));
  };

  return (
    <div className="product-page">

      {/* Navbar */}
      <nav className="navbar">
        <h2>Paradise Nursery</h2>

        <div className="nav-links">
          <a href="/">Home</a>

          <a href="#plants">Plants</a>

          <a href="/cart">
            🛒 Cart ({cartCount})
          </a>
        </div>
      </nav>

      {/* Product Listing */}
      <main id="plants">
        <h1>Our Houseplants</h1>

        {categories.map((category) => (
          <section className="category" key={category}>
            <h2>{category}</h2>

            <div className="product-grid">

              {plants
                .filter((plant) => plant.category === category)
                .map((plant) => (
                  <div className="product-card" key={plant.id}>

                    <img
                      src={plant.image}
                      alt={plant.name}
                    />

                    <h3>{plant.name}</h3>

                    <p>₹{plant.price}</p>

                    <button
                      disabled={addedToCart[plant.name]}
                      onClick={() => handleAddToCart(plant)}
                    >
                      {addedToCart[plant.name]
                        ? "Added to Cart"
                        : "Add to Cart"}
                    </button>

                  </div>
                ))}

            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

export default ProductList;