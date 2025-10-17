import React, { useContext } from "react";
import styles from "./NavBar.module.css";
import { NavLink } from "react-router-dom";
import { CoinContext } from "../context/CoinContext";

function NavBar() {
  const { setCurrency } = useContext(CoinContext);

  const currencyHandler = (e) => {
    switch (e.target.value) {
      case "usd": {
        setCurrency({ name: "usd", symbol: "$" });
        break;
      }
      case "eur": {
        setCurrency({ name: "eur", symbol: "€" });
        break;
      }
      case "inr": {
        setCurrency({ name: "inr", symbol: "₹" });
        break;
      }
      default: {
        setCurrency({ name: "usd", symbol: "$" });
        break;
      }
    }
  };

  return (
    <nav className={styles.navbar}>
      <NavLink to="/">
        <h1>Xchange</h1>
      </NavLink>
      <ul>
        <li>
          <NavLink to="/">Home</NavLink>
        </li>
        <li>
          <NavLink to="feacture">Features</NavLink>
        </li>
        <li>
          <NavLink to="pricing">Pricing</NavLink>
        </li>
        <li>
          <NavLink to="blog">Blog</NavLink>
        </li>
      </ul>

      <div className={styles.right}>
        <select onChange={currencyHandler}>
          <option value="usd">USD</option>
          <option value="eur">EUR</option>
          <option value="inr">INR</option>
        </select>
        <button>Sign Up</button>
      </div>
    </nav>
  );
}

export default NavBar;
