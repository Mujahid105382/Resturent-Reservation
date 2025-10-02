import React, { useState } from "react";

const Menu = () => {
  const menuData = {
    Breakfast: [
      { id: 1, name: "Pancakes", price: "$5.99", image: "/images/pancakes.jpg" },
      { id: 2, name: "Avocado Toast", price: "$6.50", image: "/images/avocado-toast.jpg" },
      { id: 3, name: "Scrambled Eggs", price: "$4.99", image: "/images/scrambled-eggs.jpg" },
      { id: 4, name: "French Toast", price: "$5.75", image: "/images/french-toast.jpg" },
      { id: 5, name: "Omelette", price: "$6.25", image: "/images/omelette.jpg" },
    ],
    Lunch: [
      { id: 6, name: "Cheeseburger", price: "$9.49", image: "/images/cheeseburger.jpg" },
      { id: 7, name: "Pasta Alfredo", price: "$11.50", image: "/images/pasta-alfredo.jpg" },
      { id: 8, name: "BLT Sandwich", price: "$8.50", image: "/images/blt-sandwich.jpg" },
      { id: 9, name: "Caesar Salad", price: "$9.25", image: "/images/caesar-salad.jpg" },
      { id: 10, name: "Margherita Pizza", price: "$12.99", image: "/images/margherita-pizza.jpg" },
    ],
    Dinner: [
      { id: 11, name: "Steak", price: "$19.99", image: "/images/steak.jpg" },
      { id: 12, name: "Salmon Fillet", price: "$18.50", image: "/images/salmon.jpg" },
      { id: 13, name: "Spaghetti Bolognese", price: "$14.99", image: "/images/spaghetti-bolognese.jpg" },
      { id: 14, name: "Roasted Chicken", price: "$16.50", image: "/images/roasted-chicken.jpg" },
      { id: 15, name: "Grilled Shrimp", price: "$17.75", image: "/images/grilled-shrimp.jpg" },
    ],
  };

  const [activeCategory, setActiveCategory] = useState("Breakfast");

  const styles = {
    menuPage: { padding: "40px 20px", backgroundColor: "#fdf6f0", fontFamily: "'Arial', sans-serif", textAlign: "center" },
    heading: { fontSize: "3rem", marginBottom: "20px", color: "#e63946" },
    tabs: { display: "flex", justifyContent: "center", gap: "20px", marginBottom: "30px" },
    tabBtn: (active) => ({
      padding: "10px 20px",
      cursor: "pointer",
      border: "2px solid #e63946",
      borderRadius: "8px",
      backgroundColor: active ? "#e63946" : "#fff",
      color: active ? "#fff" : "#e63946",
      fontWeight: "bold",
      transition: "0.3s",
    }),
    menuGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px" },
    menuCard: { background: "#fff", borderRadius: "15px", overflow: "hidden", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", transition: "transform 0.3s ease", cursor: "pointer" },
    menuImage: { width: "100%", height: "180px", objectFit: "cover" },
    itemName: { margin: "15px 0 5px", fontSize: "1.2rem", color: "#1d3557" },
    price: { marginBottom: "15px", fontWeight: "bold", color: "#e63946" },
  };

  return (
    <section style={styles.menuPage}>
      <h1 style={styles.heading}>Our Menu</h1>

      {/* Tabs */}
      <div style={styles.tabs}>
        {Object.keys(menuData).map(category => (
          <button key={category} style={styles.tabBtn(category === activeCategory)} onClick={() => setActiveCategory(category)}>
            {category}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div style={styles.menuGrid}>
        {menuData[activeCategory].map(item => (
          <div key={item.id} style={styles.menuCard} onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"} onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>
            <img src={item.image} alt={item.name} style={styles.menuImage} loading="lazy" />
            <h3 style={styles.itemName}>{item.name}</h3>
            <p style={styles.price}>{item.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Menu;
