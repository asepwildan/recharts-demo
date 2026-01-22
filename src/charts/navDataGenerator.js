// navDataGenerator.js

export const generateDailyData = () => {
    const result = [];
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    let currentValue = 10.0; // starting NAV

    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth(); // 0-11
    const currentDay = now.getDate();

    // ========== Generate from 10 years ago ==========
    const startYear = currentYear - 10; // 10 years back
    // ================================================

    // Generate from startYear to current year
    for (let year = startYear; year <= currentYear; year++) {
        const yearData = { year, months: [] };
        const maxMonth = (year === currentYear) ? currentMonth : 11; // 0-11

        for (let month = 0; month <= maxMonth; month++) {
            const maxDay = (year === currentYear && month === currentMonth)
                ? currentDay
                : new Date(year, month + 1, 0).getDate();

            const monthData = {
                month: month + 1,
                name: monthNames[month],
                days: []
            };

            // ========== MONTHLY TREND CYCLE - MORE AGGRESSIVE ==========
            const monthlyTrend = Math.sin(month * 0.8) * 0.015; // from 0.004 → 0.015 (3.75x larger)
            const monthlyVolatilityFactor = 0.5 + Math.random() * 1.5; // from 0.7-1.3 → 0.5-2.0 (more volatile)
            // ===========================================================

            for (let day = 1; day <= maxDay; day++) {
                // ========== TREND - MORE DYNAMIC ==========
                const trend = (Math.random() - 0.48) * 0.008; // can go up/down, larger

                // ========== VOLATILITY - HIGHER ==========
                const randomChange = (Math.random() - 0.5) * 2;
                const volatility = randomChange * 5.0 * monthlyVolatilityFactor; // from 1.5 → 3.5 (2.3x more volatile)

                // ========== SPIKE - MORE FREQUENT & LARGER ==========
                const hasSpike = Math.random() < 0.50; // from 0.12 → 0.20 (more frequent)
                const spikeAmount = hasSpike ? (Math.random() - 0.5) * 20 : 0; // from 6 → 12 (2x larger)

                // ========== WEEKLY PATTERN (optional - adds variation) ==========
                const dayOfWeek = new Date(year, month, day).getDay();
                const weeklyEffect = (dayOfWeek === 1 || dayOfWeek === 5) ? 0.003 : 0; // Monday & Friday more volatile

                const totalChange = trend + monthlyTrend + (volatility / 100) + (spikeAmount / 100) + weeklyEffect;
                currentValue = currentValue * (1 + totalChange);

                // Lower bound more flexible
                if (currentValue < 3) currentValue = 3 + Math.random() * 3;

                // Add upper bound to prevent too high values
                if (currentValue > 50) currentValue = currentValue * 0.95;

                monthData.days.push({
                    date: `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
                    value: Number(currentValue.toFixed(3))
                });
            }
            yearData.months.push(monthData);
        }
        result.push(yearData);
    }
    console.log("result", result)
    return result;
};

// Helper function to flatten data
export const getAllDailyData = (navData) => {
    const allDays = [];
    navData.forEach(yearData => {
        yearData.months.forEach(monthData => {
            monthData.days.forEach(day => {
                allDays.push({
                    ...day,
                    year: yearData.year,
                    monthName: monthData.name,
                    monthNum: monthData.month
                });
            });
        });
    });
    return allDays;
};

// Generate hourly data for today
export const generateTodayHourlyData = (baseValue) => {
    const now = new Date();
    const currentHour = now.getHours();
    const hourlyData = [];
    let currentValue = baseValue || 12.987;

    for (let hour = 0; hour <= currentHour; hour++) {
        const volatility = (Math.random() - 0.5) * 0.15;
        currentValue = currentValue * (1 + volatility / 100);

        hourlyData.push({
            hour: hour,
            time: `${String(hour).padStart(2, '0')}:00`,
            value: Number(currentValue.toFixed(3)),
            fullTime: `${String(hour).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
        });
    }

    return hourlyData;
};