import React, { useState, useMemo } from "react";
import { generateDailyData } from "./navDataGenerator";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { getLast30DaysData_Interval5, getLastNMonthsData, getYTDData, getBackwardYearlyData, getAllDataAdaptive } from "./helper";
import "./StockChart.css";
import dayjs from "dayjs";
const StockChart = () => {
  const [activeTab, setActiveTab] = useState("1M");
  const timeframes = [
    { id: "1D", label: "1D" },
    { id: "1M", label: "1M" },
    { id: "3M", label: "3M" },
    { id: "YTD", label: "YTD" },
    { id: "1Y", label: "1Y" },
    { id: "3Y", label: "3Y" },
    { id: "5Y", label: "5Y" },
    { id: "10Y", label: "10Y" },
    { id: "ALL", label: "ALL" },
  ];

  const allGeneratedData = useMemo(() => generateDailyData(), []);

  const rawData = useMemo(() => {
    switch (activeTab) {
      case "3M":
        return getLastNMonthsData(allGeneratedData, {
          months: 3,
          maxDataPoints: 61,
        });
      case "1M":
        return getLast30DaysData_Interval5(allGeneratedData);
      case "YTD":
        return getYTDData(allGeneratedData)
      case "1Y":
        return getBackwardYearlyData({
          years: 1,
          intervalDays: 1,
          chartData: allGeneratedData,
          displayMode: 'dayInterval',
          displayInterval: 20
        });
      case "3Y":
        return getBackwardYearlyData({
          years: 3,
          intervalDays: 5,
          chartData: allGeneratedData,
          displayMode: 'dataInterval',
          displayInterval: 20
        });
      case "5Y":
        return getBackwardYearlyData({
          years: 5,
          intervalDays: 10,
          chartData: allGeneratedData,
          displayMode: 'yearStart',
        });
      case "10Y":
        return getBackwardYearlyData({
          years: 10,
          intervalDays: 10,
          chartData: allGeneratedData,
          displayMode: 'yearStart',
        });
      case "ALL":
        return getAllDataAdaptive(allGeneratedData)
      default:
        return [];
    }
  }, [activeTab, allGeneratedData]);

  console.log("raw", rawData);
  const data = useMemo(() => {
    return rawData.map((item, index) => ({
      ...item,
      index: index,
    }));
  }, [rawData]);
  console.log("data with index", data);

  const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload || !payload.length) {
      return null;
    }
    const dataPoint = payload[0].payload;

    return (
      <div className="custom-tooltip">
        <p className="tooltip-date">
          {dayjs(dataPoint.date).format("DD MMM YYYY")}
        </p>
        <p className="tooltip-value">RM: {dataPoint.value}</p>
      </div>
    );
  };

  const tickIndices = useMemo(() => {
    return data
      .filter((d) => d.displayXaxis && d.displayXaxis !== "")
      .map((d) => d.index);
  }, [data]);
  const CustomXAxisTick = (props) => {
    const { x, y, payload } = props;
    const dataPoint = data.find((d) => d.index === payload.value);

    if (dataPoint && dataPoint.displayXaxis) {
      return (
        <g transform={`translate(${x},${y})`}>
          <text
            x={0}
            y={0}
            dy={16}
            textAnchor="middle"
            fill="#666"
            fontSize={12}
          >
            {dataPoint.displayXaxis}
          </text>
        </g>
      );
    }
    return null;
  };

  return (
    <div className="stock-chart-container">
      <div className="chart-header">
        <h3 className="chart-title">Daily NAV per Unit</h3>
        <div className="chart-value-wrapper">
          <span className="chart-value">
            RM{" "}
            {data.length > 0
              ? data[data.length - 1].value.toFixed(3)
              : "12.987"}
          </span>
        </div>
      </div>

      <div className="tabs-container">
        {timeframes.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`tab ${activeTab === tab.id ? "tab-active" : ""}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <ResponsiveContainer width="100%" height={400} className="chart-wrapper">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 20, left: 20, bottom: 30 }}
        >
          <CartesianGrid
            strokeDasharray="0"
            stroke="#f3f4f6"
            vertical={false}
          />
          <XAxis
            dataKey="index"
            axisLine={false}
            tickLine={false}
            tick={<CustomXAxisTick />}
            ticks={tickIndices}
          />
          <YAxis width={10} tick={false} axisLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Area
            dataKey="value"
            stroke="#892331"
            strokeWidth={2}
            fill="url(#colorValue)"
            type="monotone"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StockChart;
