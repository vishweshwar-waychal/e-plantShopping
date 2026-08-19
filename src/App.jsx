import { Routes, Route } from "react-router-dom";
import "./App.css";
import AboutUs from "./components/AboutUs";
import ProductList from "./components/ProductList";
import CartItem from "./components/CartItem";

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1>Paradise Nursery</h1>

          <p>
            Bring nature into your home with beautiful and healthy
            houseplants.
          </p>

          <a href="/plants">
            <button className="get-started">
              Get Started
            </button>
          </a>
        </div>
      </section>

      <AboutUs />
    </>
  );
}

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/plants" element={<ProductList />} />
        <Route path="/cart" element={<CartItem />} />
      </Routes>
    </div>
  );
}

export default App;