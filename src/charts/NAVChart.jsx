import React, { useState, useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  generateDailyData,
  getAllDailyData,
  generateTodayHourlyData,
} from "./navDataGenerator";

const NAVChart = () => {
  const [timeframe, setTimeframe] = useState("1Y");
  const [selectedMonth, setSelectedMonth] = useState("ALL");
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [startDate, setStartDate] = useState(() => {
    const tenYearsAgo = new Date();
    tenYearsAgo.setFullYear(tenYearsAgo.getFullYear() - 10);
    return tenYearsAgo.toISOString().split("T")[0];
  });
  const [endDate, setEndDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  });
  const [isCustomDateRange, setIsCustomDateRange] = useState(false);

  const navData = useMemo(() => generateDailyData(), []);

  const timeframes = ["1D", "1M", "3M", "YTD", "1Y", "3Y", "5Y", "10Y", "ALL"];

  const getLast30DaysData = () => {
    const now = new Date();
    const thirtyDaysAgo = new Date(now);
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const allDays = getAllDailyData(navData);

    const last30Days = allDays.filter((d) => {
      const itemDate = new Date(d.date);
      return itemDate >= thirtyDaysAgo && itemDate <= now;
    });

    // console.log(
    //   "30 hari ",
    //   last30Days.map((d) => ({
    //     ...d,
    //     day: new Date(d.date).getDate().toString(),
    //     label: new Date(d.date).toLocaleDateString("en-US", {
    //       month: "short",
    //       day: "numeric",
    //     }),
    //   }))
    // );

    return last30Days.map((d) => ({
      ...d,
      day: new Date(d.date).getDate().toString(),
      label: new Date(d.date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
    }));
  };

  // Helper: Get monthly averages
  const getMonthlyData = (year) => {
    const yearData = navData.find((y) => y.year === year);
    if (!yearData) return [];

    return yearData.months.map((monthData) => {
      const avg =
        monthData.days.reduce((sum, day) => sum + day.value, 0) /
        monthData.days.length;
      return {
        month: monthData.name,
        value: avg,
        year: year,
      };
    });
  };

  // Helper: Get yearly averages
  const getYearlyData = () => {
    return navData.map((yearData) => {
      let totalValue = 0;
      let totalDays = 0;

      yearData.months.forEach((monthData) => {
        monthData.days.forEach((day) => {
          totalValue += day.value;
          totalDays++;
        });
      });

      return {
        year: yearData.year.toString(),
        value: totalValue / totalDays,
      };
    });
  };

  // Get filtered data based on custom date range
  const getCustomRangeData = () => {
    if (!startDate || !endDate) return [];

    const allDays = getAllDailyData(navData);
    const filtered = allDays.filter(
      (item) => item.date >= startDate && item.date <= endDate
    );

    const daysDiff = Math.ceil(
      (new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)
    );

    if (daysDiff <= 31) {
      return filtered.map((item) => ({
        date: item.date,
        value: item.value,
        label: new Date(item.date).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
      }));
    } else if (daysDiff <= 365) {
      const weeks = [];
      for (let i = 0; i < filtered.length; i += 7) {
        const weekData = filtered.slice(i, i + 7);
        const avg =
          weekData.reduce((sum, d) => sum + d.value, 0) / weekData.length;
        weeks.push({
          label: `W${Math.floor(i / 7) + 1}`,
          value: avg,
        });
      }
      return weeks;
    } else {
      const months = {};
      filtered.forEach((item) => {
        const key = `${item.year}-${item.monthNum}`;
        if (!months[key]) {
          months[key] = {
            values: [],
            monthName: item.monthName,
            year: item.year,
          };
        }
        months[key].values.push(item.value);
      });

      return Object.values(months).map((m) => ({
        label: `${m.monthName} ${m.year}`,
        value: m.values.reduce((a, b) => a + b, 0) / m.values.length,
      }));
    }
  };

  // Get chart data based on current state
  const getChartData = () => {
    if (isCustomDateRange) {
      return { data: getCustomRangeData(), xKey: "label" };
    }

    switch (timeframe) {
      case "1D":
        const allDays = getAllDailyData(navData);
        const latestDay = allDays[allDays.length - 1];
        const todayData = generateTodayHourlyData(latestDay?.value);
        return { data: todayData, xKey: "time" };

      case "1M":
        const last30DaysData = getLast30DaysData();
        return { data: last30DaysData, xKey: "label" };

      case "3M":
        const allDays3M = getAllDailyData(navData);
        const now3M = new Date();
        const threeMonthsAgo = new Date(now3M);
        threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);

        const last3Months = allDays3M.filter((d) => {
          const itemDate = new Date(d.date);
          return itemDate >= threeMonthsAgo && itemDate <= now3M;
        });

        const weeks = [];
        for (let i = 0; i < last3Months.length; i += 7) {
          const weekData = last3Months.slice(i, i + 7);
          const avg =
            weekData.reduce((sum, d) => sum + d.value, 0) / weekData.length;

          const firstDay = weekData[0];
          const weekLabel = new Date(firstDay.date).toLocaleDateString(
            "en-US",
            {
              month: "short",
              day: "numeric",
            }
          );

          weeks.push({
            week: weekLabel,
            value: avg,
          });
        }
        return { data: weeks, xKey: "week" };

      case "YTD":
        const allDaysYTD = getAllDailyData(navData);
        const nowYTD = new Date();
        const currentYearYTD = nowYTD.getFullYear();
        const startOfYear = new Date(currentYearYTD, 0, 1);

        const ytdData = allDaysYTD.filter((d) => {
          const itemDate = new Date(d.date);
          return itemDate >= startOfYear && itemDate <= nowYTD;
        });

        const monthsPassed = nowYTD.getMonth() + 1;

        if (monthsPassed <= 3) {
          const weeksYTD = [];
          for (let i = 0; i < ytdData.length; i += 7) {
            const weekData = ytdData.slice(i, i + 7);
            if (weekData.length === 0) continue;

            const avg =
              weekData.reduce((sum, d) => sum + d.value, 0) / weekData.length;
            const firstDay = weekData[0];
            const weekLabel = new Date(firstDay.date).toLocaleDateString(
              "en-US",
              {
                month: "short",
                day: "numeric",
              }
            );

            weeksYTD.push({
              week: weekLabel,
              value: avg,
            });
          }
          return { data: weeksYTD, xKey: "week" };
        } else {
          const monthlyData = {};

          ytdData.forEach((item) => {
            const monthKey = item.monthName;
            if (!monthlyData[monthKey]) {
              monthlyData[monthKey] = {
                values: [],
                month: item.monthName,
              };
            }
            monthlyData[monthKey].values.push(item.value);
          });

          const result = Object.values(monthlyData).map((m) => ({
            month: m.month,
            value: m.values.reduce((a, b) => a + b, 0) / m.values.length,
          }));

          return { data: result, xKey: "month" };
        }

      case "1Y":
        if (selectedMonth !== "ALL") {
          const currentYear = new Date().getFullYear();
          const yearData = navData.find((y) => y.year === currentYear);
          const monthData = yearData?.months.find(
            (m) => m.name === selectedMonth
          );
          if (monthData) {
            return {
              data: monthData.days.map((d) => ({
                ...d,
                day: new Date(d.date).getDate().toString(),
              })),
              xKey: "day",
            };
          }
          return { data: [], xKey: "day" };
        }

        const allDays1Y = getAllDailyData(navData);
        const now1Y = new Date();
        const oneYearAgo = new Date(now1Y);
        oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

        const last1Year = allDays1Y.filter((d) => {
          const itemDate = new Date(d.date);
          return itemDate >= oneYearAgo && itemDate <= now1Y;
        });

        const monthlyData1Y = {};
        last1Year.forEach((item) => {
          const key = `${item.year}-${item.monthNum}`;
          if (!monthlyData1Y[key]) {
            monthlyData1Y[key] = {
              values: [],
              month: item.monthName,
              year: item.year,
              monthNum: item.monthNum,
            };
          }
          monthlyData1Y[key].values.push(item.value);
        });

        const result1Y = Object.values(monthlyData1Y)
          .sort((a, b) => {
            if (a.year !== b.year) return a.year - b.year;
            return a.monthNum - b.monthNum;
          })
          .map((m) => ({
            month: m.month,
            value: m.values.reduce((a, b) => a + b, 0) / m.values.length,
            year: m.year,
          }));

        return { data: result1Y, xKey: "month" };

      case "3Y":
        const allDays3Y = getAllDailyData(navData);
        const now3Y = new Date();
        const threeYearsAgo = new Date(now3Y);
        threeYearsAgo.setFullYear(threeYearsAgo.getFullYear() - 3);

        const last3Years = allDays3Y.filter((d) => {
          const itemDate = new Date(d.date);
          return itemDate >= threeYearsAgo && itemDate <= now3Y;
        });

        const monthlyData3Y = {};
        last3Years.forEach((item) => {
          const key = `${item.year}-${String(item.monthNum).padStart(2, "0")}`;
          if (!monthlyData3Y[key]) {
            monthlyData3Y[key] = {
              values: [],
              month: item.monthName,
              year: item.year,
              monthNum: item.monthNum,
            };
          }
          monthlyData3Y[key].values.push(item.value);
        });

        const result3Y = Object.values(monthlyData3Y)
          .sort((a, b) => {
            if (a.year !== b.year) return a.year - b.year;
            return a.monthNum - b.monthNum;
          })
          .map((m, index, arr) => {
            const avg = m.values.reduce((a, b) => a + b, 0) / m.values.length;

            const displayLabel = m.monthNum === 1 ? m.year.toString() : "";

            return {
              year: displayLabel,
              value: avg,
              fullDate: `${m.month} ${m.year}`,
            };
          });

        return { data: result3Y, xKey: "year" };

      case "ALL":
        return { data: getYearlyData(), xKey: "year" };

      default:
        const defYear = new Date().getFullYear();
        return { data: getMonthlyData(defYear), xKey: "month" };
    }
  };

  const { data, xKey } = getChartData();

  const handleTimeframeClick = (tf) => {
    setTimeframe(tf);
    setIsCustomDateRange(false);
    if (tf === "1Y" || tf === "ALL") {
      setSelectedMonth("ALL");
    }
  };

  const handleMonthClick = (month) => {
    setSelectedMonth(month);
    setIsCustomDateRange(false);
    setTimeframe("1Y");
  };

  const formatDateRange = () => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const options = { month: "short", day: "numeric", year: "numeric" };
    return `${start.toLocaleDateString(
      "en-US",
      options
    )} - ${end.toLocaleDateString("en-US", options)}`;
  };

  const handleApplyDateRange = () => {
    setShowDatePicker(false);
    setIsCustomDateRange(true);
    setTimeframe("1Y");
    setSelectedMonth("ALL");
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;

      return (
        <div
          style={{
            background: "#7d2e3d",
            color: "white",
            padding: "8px 12px",
            borderRadius: "6px",
            fontSize: "13px",
            fontWeight: "600",
            textAlign: "left",
          }}
        >
          {data.fullDate && (
            <div
              style={{ fontSize: "11px", opacity: 0.9, marginBottom: "2px" }}
            >
              {data.fullDate}
            </div>
          )}
          <div
            style={{
              fontSize: "12px",
              fontWeight: "400",
            }}
          >
            22 Jan
          </div>
          <div>RM {payload[0].value.toFixed(3)}</div>
        </div>
      );
    }
    return null;
  };
  const CustomXAxisTick = ({ x, y, payload }) => {
    const isActive = selectedMonth === payload.value;

    return (
      <g transform={`translate(${x},${y})`}>
        <text
          x={0}
          y={0}
          dy={16}
          textAnchor="middle"
          fill={isActive ? "#7d2e3d" : "#9ca3af"}
          fontSize={12}
          fontWeight={isActive ? "600" : "400"}
          style={{
            cursor: "pointer",
            transition: "all 0.2s",
          }}
          onClick={() => handleMonthClick(payload.value)}
        >
          {payload.value}
        </text>
        {isActive && (
          <line
            x1={-20}
            y1={25}
            x2={20}
            y2={25}
            stroke="#7d2e3d"
            strokeWidth={2}
          />
        )}
      </g>
    );
  };
  const getXAxisInterval = () => {
    if (timeframe === "1M" || timeframe === "1D") {
      if (data.length <= 10) return 0;
      if (data.length <= 20) return 1;
      return Math.floor(data.length / 10);
    }

    if (timeframe === "3Y") {
      return 0;
    }

    if (data.length > 50) {
      return Math.floor(data.length / 10);
    }

    return "preserveStartEnd";
  };
  return (
    <div
      style={{
        padding: "24px",
        backgroundColor: "white",
        borderRadius: "12px",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {/* Header */}

      {/* Timeframe buttons */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          marginBottom: "20px",
          justifyContent: "flex-end",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        {timeframes.map((tf) => (
          <button
            key={tf}
            onClick={() => handleTimeframeClick(tf)}
            style={{
              padding: "6px 12px",
              border: "none",
              borderRadius: "6px",
              fontSize: "13px",
              fontWeight: "500",
              cursor: "pointer",
              backgroundColor:
                timeframe === tf && !isCustomDateRange
                  ? "#7d2e3d"
                  : "transparent",
              color: timeframe === tf && !isCustomDateRange ? "white" : "#666",
              transition: "all 0.2s",
            }}
          >
            {tf}
          </button>
        ))}

        {/* Date Range Picker Button */}
        <div style={{ position: "relative" }}>
          <button
            onClick={() => setShowDatePicker(!showDatePicker)}
            style={{
              padding: "6px 12px",
              border: "1px solid #e5e7eb",
              borderRadius: "6px",
              fontSize: "13px",
              fontWeight: "500",
              cursor: "pointer",
              backgroundColor: isCustomDateRange ? "#7d2e3d" : "white",
              color: isCustomDateRange ? "white" : "#666",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              transition: "all 0.2s",
            }}
          >
            📅 {formatDateRange()}
          </button>

          {showDatePicker && (
            <div
              style={{
                position: "absolute",
                top: "100%",
                right: 0,
                marginTop: "8px",
                backgroundColor: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                padding: "16px",
                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                zIndex: 1000,
                minWidth: "280px",
              }}
            >
              <div style={{ marginBottom: "12px" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: "500",
                    color: "#666",
                    marginBottom: "4px",
                  }}
                >
                  Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  min={(() => {
                    const tenYearsAgo = new Date();
                    tenYearsAgo.setFullYear(tenYearsAgo.getFullYear() - 10);
                    return tenYearsAgo.toISOString().split("T")[0];
                  })()}
                  max={new Date().toISOString().split("T")[0]}
                  style={{
                    width: "100%",
                    padding: "8px",
                    border: "1px solid #e5e7eb",
                    borderRadius: "6px",
                    fontSize: "13px",
                  }}
                />
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: "500",
                    color: "#666",
                    marginBottom: "4px",
                  }}
                >
                  End Date
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  min={(() => {
                    const tenYearsAgo = new Date();
                    tenYearsAgo.setFullYear(tenYearsAgo.getFullYear() - 10);
                    return tenYearsAgo.toISOString().split("T")[0];
                  })()}
                  max={new Date().toISOString().split("T")[0]}
                  style={{
                    width: "100%",
                    padding: "8px",
                    border: "1px solid #e5e7eb",
                    borderRadius: "6px",
                    fontSize: "13px",
                  }}
                />
              </div>

              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  onClick={handleApplyDateRange}
                  style={{
                    flex: 1,
                    padding: "8px",
                    backgroundColor: "#7d2e3d",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    fontSize: "13px",
                    fontWeight: "500",
                    cursor: "pointer",
                  }}
                >
                  Apply
                </button>
                <button
                  onClick={() => setShowDatePicker(false)}
                  style={{
                    flex: 1,
                    padding: "8px",
                    backgroundColor: "white",
                    color: "#666",
                    border: "1px solid #e5e7eb",
                    borderRadius: "6px",
                    fontSize: "13px",
                    fontWeight: "500",
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={350}>
        <AreaChart
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 30 }}
        >
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#c4999f" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#c4999f" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="0"
            stroke="#f3f4f6"
            vertical={false}
          />
          <XAxis
            dataKey={xKey}
            axisLine={false}
            tickLine={false}
            tick={
              selectedMonth === "ALL" &&
              timeframe === "1Y" &&
              !isCustomDateRange ? (
                <CustomXAxisTick />
              ) : (
                { fill: "#9ca3af", fontSize: 12 }
              )
            }
            dy={10}
            height={60}
            interval={getXAxisInterval()}
          />

          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#9ca3af", fontSize: 12 }}
            domain={["auto", "auto"]}
            hide={true}
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ stroke: "#7d2e3d", strokeWidth: 1 }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#7d2e3d"
            strokeWidth={2.5}
            fillOpacity={1}
            fill="url(#colorValue)"
            activeDot={{
              r: 6,
              fill: "#7d2e3d",
              stroke: "white",
              strokeWidth: 2,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default NAVChart;
