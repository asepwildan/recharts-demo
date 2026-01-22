import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const NormalCharts= () => {
  const [timeframe, setTimeframe] = useState('1Y');
  
  // Sample data - replace with your actual data
  const data = [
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
  ];

  const timeframes = ['1D', '1M', '3M', 'YTD', '1Y', '3Y', '5Y', '10Y', 'ALL'];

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
        alignItems: 'center'
      }}>
        {timeframes.map(tf => (
          <button
            key={tf}
            onClick={() => setTimeframe(tf)}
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

      {/* Chart */}
      <ResponsiveContainer width="100%" height={350}>
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#c4999f" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#c4999f" stopOpacity={0.05}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="0" stroke="#f3f4f6" vertical={false} />
          <XAxis 
            dataKey="month" 
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#9ca3af', fontSize: 12 }}
            dy={10}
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

export default NormalCharts;