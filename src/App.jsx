import React, { useState } from "react";
import "./App.css";
import NormalCharts from "./charts/Normal";
import ByMonth from "./charts/ByMonth";
import StockChart from "./charts/example";
import NAVChart from "./charts/NAVChart";
const App = () => {
  return (
    <>
      {/* 
      <h2>Normal</h2>
      <NormalCharts />
      <h2>Filter By Month</h2>
      <ByMonth />
      <h2>Full features</h2> */}
      <div style={{ width: "1200px", height: "700px" }}>
        <NAVChart />
        <StockChart />
      </div>
    </>
  );
};

export default App;
