import react from "react";
import { useState } from "react";
import "./HomePage.css";



const HomePage = () => {
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    setQuery(e.target.value);
    console.log("Searching for:", e.target.value);
  };

    
    return(
        <div className="home-container">
      {/* Header Section */}
      <header className="header">
        <h1 className="logo">GoAT</h1>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search for products…"
            value={query}
            onChange={handleSearch}
          />
          <button className="search-btn">Search</button>
        </div>
      </header>

      {/* Banner */}
      <section className="banner">
        <h2>Discover the Best Products</h2>
        <p>Shop the latest trends at unbeatable prices.</p>
      </section>

      {/* Example Products */}
      <section className="products">
        <h3>Popular Products</h3>
        <div className="product-grid">
          <div className="product-card">
            <img src="https://via.placeholder.com/200" alt="" />
            <h4>Product 1</h4>
            <p>$29.99</p>
          </div>

          <div className="product-card">
            <img src="https://via.placeholder.com/200" alt="" />
            <h4>Product 2</h4>
            <p>$49.99</p>
          </div>

          <div className="product-card">
            <img src="https://via.placeholder.com/200" alt="" />
            <h4>Product 3</h4>
            <p>$19.99</p>
          </div>
        </div>
      </section>
    </div>
    );
}
export default HomePage;