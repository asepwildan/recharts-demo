import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const FullFeatures = () => {
    const [timeframe, setTimeframe] = useState('1Y');
    const [selectedMonth, setSelectedMonth] = useState('ALL');

    // Sample data - replace with your actual data
    const allData = {
        'Jan': [
            { day: '1', value: 10.1 },
            { day: '5', value: 10.3 },
            { day: '10', value: 10.5 },
            { day: '15', value: 10.4 },
            { day: '20', value: 10.6 },
            { day: '25', value: 10.7 },
            { day: '31', value: 10.2 }
        ],
        'Feb': [
            { day: '1', value: 10.3 },
            { day: '5', value: 10.8 },
            { day: '10', value: 11.2 },
            { day: '15', value: 11.5 },
            { day: '20', value: 11.6 },
            { day: '28', value: 11.8 }
        ],
        'Mar': [
            { day: '1', value: 11.5 },
            { day: '5', value: 11.0 },
            { day: '10', value: 10.3 },
            { day: '15', value: 9.8 },
            { day: '20', value: 9.5 },
            { day: '25', value: 9.6 },
            { day: '31', value: 9.5 }
        ],
        'Apr': [
            { day: '1', value: 9.7 },
            { day: '5', value: 10.0 },
            { day: '10', value: 10.4 },
            { day: '15', value: 10.6 },
            { day: '20', value: 10.9 },
            { day: '30', value: 10.8 }
        ],
        'May': [
            { day: '1', value: 10.7 },
            { day: '5', value: 10.5 },
            { day: '10', value: 10.3 },
            { day: '15', value: 10.1 },
            { day: '20', value: 10.0 },
            { day: '25', value: 10.1 },
            { day: '31', value: 10.2 }
        ],
        'Jun': [
            { day: '1', value: 10.3 },
            { day: '5', value: 10.6 },
            { day: '10', value: 10.9 },
            { day: '15', value: 11.2 },
            { day: '20', value: 11.4 },
            { day: '30', value: 11.5 }
        ],
        'Jul': [
            { day: '1', value: 11.6 },
            { day: '5', value: 11.9 },
            { day: '10', value: 12.2 },
            { day: '15', value: 12.5 },
            { day: '20', value: 12.7 },
            { day: '25', value: 12.9 },
            { day: '31', value: 12.8 }
        ],
        'Aug': [
            { day: '1', value: 12.7 },
            { day: '5', value: 12.5 },
            { day: '10', value: 12.2 },
            { day: '15', value: 11.9 },
            { day: '20', value: 11.8 },
            { day: '25', value: 11.9 },
            { day: '31', value: 11.9 }
        ],
        'Sep': [
            { day: '1', value: 12.0 },
            { day: '5', value: 12.4 },
            { day: '10', value: 12.8 },
            { day: '15', value: 13.2 },
            { day: '20', value: 13.4 },
            { day: '25', value: 13.3 },
            { day: '30', value: 13.328 }
        ],
        'Oct': [
            { day: '1', value: 13.1 },
            { day: '5', value: 12.8 },
            { day: '10', value: 12.3 },
            { day: '15', value: 11.8 },
            { day: '20', value: 11.4 },
            { day: '25', value: 11.3 },
            { day: '31', value: 11.2 }
        ],
        'Nov': [
            { day: '1', value: 11.3 },
            { day: '5', value: 11.5 },
            { day: '10', value: 11.7 },
            { day: '15', value: 11.9 },
            { day: '20', value: 12.0 },
            { day: '25', value: 12.2 },
            { day: '30', value: 12.1 }
        ],
        'Dec': [
            { day: '1', value: 12.2 },
            { day: '5', value: 12.4 },
            { day: '10', value: 12.6 },
            { day: '15', value: 12.8 },
            { day: '20', value: 12.9 },
            { day: '25', value: 13.0 },
            { day: '31', value: 12.987 }
        ],
        'ALL': [
            { month: 'Jan', value: 10.2 },
            { month: 'Feb', value: 11.8 },
            { month: 'Mar', value: 9.5 },
            { month: 'Apr', value: 10.8 },
            { month: 'May', value: 10.2 },
            { month: 'Jun', value: 11.5 },
            { month: 'Jul', value: 12.8 },
            { month: 'Aug', value: 11.9 },
            { month: 'Sep', value: 13.328 },
            { month: 'Oct', value: 11.2 },
            { month: 'Nov', value: 12.1 },
            { month: 'Dec', value: 12.987 }
        ],
        '1D': [
            { hour: '9AM', value: 12.8 },
            { hour: '10AM', value: 12.85 },
            { hour: '11AM', value: 12.9 },
            { hour: '12PM', value: 12.92 },
            { hour: '1PM', value: 12.95 },
            { hour: '2PM', value: 12.98 },
            { hour: '3PM', value: 12.987 }
        ],
        '1M': [
            { day: '1', value: 12.2 },
            { day: '5', value: 12.4 },
            { day: '10', value: 12.6 },
            { day: '15', value: 12.8 },
            { day: '20', value: 12.9 },
            { day: '25', value: 13.0 },
            { day: '30', value: 12.987 }
        ],
        '3M': [
            { week: 'W1', value: 11.2 },
            { week: 'W2', value: 11.4 },
            { week: 'W3', value: 11.6 },
            { week: 'W4', value: 11.8 },
            { week: 'W5', value: 12.0 },
            { week: 'W6', value: 12.2 },
            { week: 'W7', value: 12.4 },
            { week: 'W8', value: 12.6 },
            { week: 'W9', value: 12.8 },
            { week: 'W10', value: 12.9 },
            { week: 'W11', value: 13.0 },
            { week: 'W12', value: 12.987 }
        ],
        'YTD': [
            { month: 'Jan', value: 12.987 }
        ],
        '3Y': [
            { quarter: 'Q1 2023', value: 8.5 },
            { quarter: 'Q2 2023', value: 9.0 },
            { quarter: 'Q3 2023', value: 9.2 },
            { quarter: 'Q4 2023', value: 9.8 },
            { quarter: 'Q1 2024', value: 10.2 },
            { quarter: 'Q2 2024', value: 10.8 },
            { quarter: 'Q3 2024', value: 11.5 },
            { quarter: 'Q4 2024', value: 12.1 },
            { quarter: 'Q1 2025', value: 12.987 }
        ],
        '5Y': [
            { year: '2021', value: 7.2 },
            { year: '2022', value: 7.8 },
            { year: '2023', value: 9.0 },
            { year: '2024', value: 10.8 },
            { year: '2025', value: 12.987 }
        ],
        '10Y': [
            { year: '2016', value: 4.5 },
            { year: '2017', value: 5.2 },
            { year: '2018', value: 5.8 },
            { year: '2019', value: 6.4 },
            { year: '2020', value: 6.8 },
            { year: '2021', value: 7.2 },
            { year: '2022', value: 7.8 },
            { year: '2023', value: 9.0 },
            { year: '2024', value: 10.8 },
            { year: '2025', value: 12.987 }
        ]
    };

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'ALL'];
    const timeframes = ['1D', '1M', '3M', 'YTD', '1Y', '3Y', '5Y', '10Y', 'ALL'];

    // Determine which data to show
    let data = allData[selectedMonth];
    let xAxisKey = selectedMonth === 'ALL' ? 'month' : 'day';

    // If timeframe is selected (not default 1Y or ALL), use timeframe data
    if (timeframe !== '1Y' && timeframe !== 'ALL') {
        data = allData[timeframe];
        selectedMonth === 'ALL'; // Reset month filter when using timeframe

        // Determine x-axis key based on timeframe
        if (timeframe === '1D') xAxisKey = 'hour';
        else if (timeframe === '1M') xAxisKey = 'day';
        else if (timeframe === '3M') xAxisKey = 'week';
        else if (timeframe === 'YTD') xAxisKey = 'month';
        else if (timeframe === '3Y') xAxisKey = 'quarter';
        else if (timeframe === '5Y' || timeframe === '10Y') xAxisKey = 'year';
    }

    const handleTimeframeClick = (tf) => {
        setTimeframe(tf);
        if (tf === '1Y' || tf === 'ALL') {
            // When switching back to yearly view
            setSelectedMonth('ALL');
        }
    };

    const handleMonthClick = (month) => {
        setSelectedMonth(month);
        if (month === 'ALL') {
            setTimeframe('1Y');
        } else {
            // Reset timeframe when selecting specific month
            setTimeframe('1Y');
        }
    };

    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            return (
                <div style={{
                    background: '#7d2e3d',
                    color: 'white',
                    padding: '8px 12px',
                    borderRadius: '6px',
                    fontSize: '13px',
                    fontWeight: '600'
                }}>
                    RM {payload[0].value.toFixed(3)}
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
                    fill={isActive ? '#7d2e3d' : '#9ca3af'}
                    fontSize={12}
                    fontWeight={isActive ? '600' : '400'}
                    style={{
                        cursor: 'pointer',
                        transition: 'all 0.2s'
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

    return (
        <div style={{
            padding: '24px',
            backgroundColor: 'white',
            borderRadius: '12px',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
        }}>
            {/* Header */}
            <div style={{ marginBottom: '24px' }}>
                <h3 style={{
                    fontSize: '16px',
                    color: '#7d2e3d',
                    fontWeight: '600',
                    margin: '0 0 12px 0'
                }}>
                    Daily NAV per Unit
                </h3>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
                    <span style={{
                        fontSize: '32px',
                        fontWeight: '700',
                        color: '#000'
                    }}>
                        RM 12.987
                    </span>
                    <span style={{
                        fontSize: '14px',
                        color: '#16a34a',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                    }}>
                        <span>↗</span>
                        RM 2.987 (22.9%)
                    </span>
                    <span style={{
                        fontSize: '13px',
                        color: '#666'
                    }}>
                        from last year
                    </span>
                </div>
            </div>

            {/* Timeframe buttons */}
            <div style={{
                display: 'flex',
                gap: '8px',
                marginBottom: '20px',
                justifyContent: 'flex-end',
                alignItems: 'center',
                flexWrap: 'wrap'
            }}>
                {timeframes.map(tf => (
                    <button
                        key={tf}
                        onClick={() => handleTimeframeClick(tf)}
                        style={{
                            padding: '6px 12px',
                            border: 'none',
                            borderRadius: '6px',
                            fontSize: '13px',
                            fontWeight: '500',
                            cursor: 'pointer',
                            backgroundColor: timeframe === tf ? '#7d2e3d' : 'transparent',
                            color: timeframe === tf ? 'white' : '#666',
                            transition: 'all 0.2s'
                        }}
                    >
                        {tf}
                    </button>
                ))}
                <button style={{
                    padding: '6px 12px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '6px',
                    fontSize: '13px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    backgroundColor: 'white',
                    color: '#666',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                }}>
                    📅 Jan 6, 2025 - Jan 16, 2025
                </button>
            </div>

            {/* Month Filter - Only show when in yearly view */}
            {(timeframe === '1Y' || timeframe === 'ALL') && (
                <div style={{
                    marginBottom: '20px',
                    display: 'flex',
                    gap: '8px',
                    flexWrap: 'wrap',
                    alignItems: 'center'
                }}>
                    <span style={{
                        fontSize: '13px',
                        color: '#666',
                        fontWeight: '500',
                        marginRight: '4px'
                    }}>
                        Filter Bulan:
                    </span>
                    {/* {months.map(month => (
                        // <button
                        //     key={month}
                        //     onClick={() => handleMonthClick(month)}
                        //     style={{
                        //         padding: '6px 14px',
                        //         border: selectedMonth === month ? 'none' : '1px solid #e5e7eb',
                        //         borderRadius: '6px',
                        //         fontSize: '12px',
                        //         fontWeight: '500',
                        //         cursor: 'pointer',
                        //         backgroundColor: selectedMonth === month ? '#7d2e3d' : 'white',
                        //         color: selectedMonth === month ? 'white' : '#666',
                        //         transition: 'all 0.2s',
                        //         boxShadow: selectedMonth === month ? '0 2px 4px rgba(125, 46, 61, 0.2)' : 'none'
                        //     }}
                        // >
                        //     {month}
                        // </button>
                    ))} */}
                </div>
            )}

            {/* Chart */}
            <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 30 }}>
                    <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#c4999f" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="#c4999f" stopOpacity={0.05} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="0" stroke="#f3f4f6" vertical={false} />
                    <XAxis
                        dataKey={xAxisKey}
                        axisLine={false}
                        tickLine={false}
                        tick={selectedMonth === 'ALL' && (timeframe === '1Y' || timeframe === 'ALL') ? <CustomXAxisTick /> : { fill: '#9ca3af', fontSize: 12 }}
                        dy={10}
                        height={60}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#9ca3af', fontSize: 12 }}
                        domain={['auto', 'auto']}
                        hide={true}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#7d2e3d', strokeWidth: 1 }} />
                    <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#7d2e3d"
                        strokeWidth={2.5}
                        fillOpacity={1}
                        fill="url(#colorValue)"
                        activeDot={{ r: 6, fill: '#7d2e3d', stroke: 'white', strokeWidth: 2 }}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default FullFeatures;