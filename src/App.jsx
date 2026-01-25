import React, { useState } from "react";
import "./App.css";
import NormalCharts from "./charts/Normal";
import ByMonth from "./charts/ByMonth";
import StockChart from "./charts/example";
import NAVChart from "./charts/NAVChart";
import DateRangePicker from "./components/DateRangePicker";
const App = () => {
  const [selectedRange, setSelectedRange] = useState(null);

  const handleApply = (range) => {
    setSelectedRange(range);
    console.log("Selected range:", range);
  };

  const handleCancel = () => {
    setSelectedRange(null);
  };
  return (
    <div className="app">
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
      {/* <h1>Date Range Picker Demo</h1>

      <div className="demo-container">
        <DateRangePicker onApply={handleApply} onCancel={handleCancel} />
      </div>

      {selectedRange && (
        <div className="selected-info">
          <p>
            <strong>Selected:</strong> {selectedRange.from.toLocaleDateString()}{" "}
            - {selectedRange.to.toLocaleDateString()}
          </p>
        </div>
      )} */}
    </div>
  );
};

export default App;
