import React, { useContext, useEffect, useState } from "react";
import styles from "./HomePage.module.css";
import { CoinContext } from "../../context/CoinContext";
import { Link } from "react-router-dom";

function HomePage() {
  const { allCoins, currency } = useContext(CoinContext);
  const [displayCoin, setDisplayCoin] = useState([]);
  const [input, setInput] = useState("");

  const inputHandler = (e) => {
    setInput(e.target.value);
    if (e.target.value === "") {
      setDisplayCoin(allCoins);
    }
  };

  const searchHandler = async (e) => {
    e.preventDefault();
    const coins = await allCoins.filter((item) =>
      item.name.toLowerCase().includes(input.toLowerCase())
    );
    setDisplayCoin(coins);
    // setInput("");
  };

  useEffect(() => {
    setDisplayCoin(allCoins || []);
  }, [allCoins]);

  return (
    <div className={styles.home}>
      <div className={styles.hero}>
        <h1>
          Largest <br /> Crypto Marketplace
        </h1>
        <p>
          welcome to the largest cryptoCurrency Marketplace <br />
          Signup to explore more about crypto.
        </p>
        <form onSubmit={searchHandler}>
          <input
            onChange={inputHandler}
            list="coinlist"
            value={input}
            type="text"
            placeholder="Search Crypto"
            required
          />

          {/* getting a dropdown when we search on e.target.value */}
          <datalist id="coinlist">
            {allCoins.map((item, index) => (
              <option key={index} value={item.name} />
            ))}
          </datalist>

          <button type="submit">Search</button>
        </form>
      </div>

      <div className={styles.cryptoTable}>
        <div className={styles.tableLayout}>
          <p>#</p>
          <p>Coins</p>
          <p>Price</p>
          <p style={{ textAlign: "center" }}>24h Change</p>
          <p className={styles.marketCap}>Market Cap</p>
        </div>

        {displayCoin.slice(0, 10).map((item, index) => (
          <Link
            to={`/coin/${item.id}`}
            className={styles.tableLayout}
            key={index}
          >
            <p>{item.market_cap_rank}</p>
            <div>
              <img src={item.image} alt={item.name} />
              {/* <p>{item.name}</p> */}
              <span>{item.name + " -" + item.symbol}</span>
            </div>
            <p>
              {currency.symbol} {item.current_price.toLocaleString()}
            </p>
            <p
              className={
                item.price_change_percentage_24h > 0 ? styles.green : styles.red
              }
            >
              {Math.floor(item.price_change_percentage_24h * 100) / 100}
            </p>
            <p className={styles.marketCap}>
              {currency.symbol} {item.market_cap.toLocaleString()}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default HomePage;
