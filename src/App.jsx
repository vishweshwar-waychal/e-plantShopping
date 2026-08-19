import { Routes, Route } from "react-router-dom";
import "./App.css";

import AboutUs from "./components/AboutUs";
import ProductList from "./components/ProductList";
import CartItem from "./components/CartItem";

function Home() {
  return (
    <>
      <div className="background-image">
        <div className="hero-content">
          <h1>Welcome to Paradise Nursery</h1>

          <p>
            Discover beautiful and healthy houseplants for your home.
          </p>

          <a href="/plants">
            <button className="get-started">
              Get Started
            </button>
          </a>
        </div>
      </div>

      <AboutUs />
    </>
  );
}

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/plants"
          element={<ProductList />}
        />

        <Route
          path="/cart"
          element={<CartItem />}
        />
      </Routes>
    </div>
  );
}

export default App;