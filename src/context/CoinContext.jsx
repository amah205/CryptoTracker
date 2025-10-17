import { createContext, useEffect, useState } from "react";

const CoinContext = createContext();

const CoinContextProvider = ({ children }) => {
  const [allCoins, setAllCoins] = useState([]);
  const [currency, setCurrency] = useState({ name: "usd", symbol: "$" });

  const fetchAllCoins = async () => {
    const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency.name}`;
    const options = {
      method: "GET",
      headers: { "x-cg-demo-api-key": "CG-aTAfhGWuS6XH5PZ9xyR8puST" },
      body: undefined,
    };

    try {
      const response = await fetch(url, options);
      const data = await response.json();
      //   console.log(data);
      setAllCoins(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchAllCoins();
  }, [currency]);

  const contextValue = {
    allCoins,
    currency,
    setCurrency,
    fetchAllCoins,
  };

  return (
    <CoinContext.Provider value={contextValue}>{children}</CoinContext.Provider>
  );
};

export { CoinContext, CoinContextProvider };
