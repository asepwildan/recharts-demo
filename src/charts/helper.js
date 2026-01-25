function formatDisplayDay(dateString, index, totalDays) {
    const date = new Date(dateString);
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

    if (index === 0 || index % 5 === 0 || index === totalDays - 1) {
        return `${monthNames[date.getMonth()]} ${date.getDate()}`;
    }

    return "";
}

export function getLast30DaysData_Interval5(jsonData, endDate = new Date()) {
    const today = new Date(endDate);
    const thirtyDaysAgo = new Date(today);
    thirtyDaysAgo.setDate(today.getDate() - 30);

    const last30Days = [];

    jsonData.forEach(yearData => {
        yearData.months.forEach(monthData => {
            monthData.days.forEach(dayData => {
                const currentDate = new Date(dayData.date);

                if (currentDate >= thirtyDaysAgo && currentDate <= today) {
                    last30Days.push({
                        date: dayData.date,
                        displayXaxis: "",
                        value: dayData.value
                    });
                }
            });
        });
    });

    last30Days.sort((a, b) => new Date(a.date) - new Date(b.date));

    const totalDays = last30Days.length;
    last30Days.forEach((item, index) => {
        item.displayXaxis = formatDisplayDay(item.date, index, totalDays);
    });

    return last30Days;
}

export function getLastNMonthsData(jsonData, options = {}) {
    const {
        endDate = new Date(),
        months = 3,
        maxDataPoints = 60
    } = options;

    const today = new Date(endDate);
    const nMonthsAgo = new Date(today);
    nMonthsAgo.setMonth(today.getMonth() - months);

    function formatDisplayDay(dateString, index) {
        const date = new Date(dateString);
        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
            "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
        ];

        if (index === 0 || index % 10 === 0) {
            return `${monthNames[date.getMonth()]} ${date.getDate()}`;
        }

        return "";
    }

    const allData = [];

    jsonData.forEach(yearData => {
        yearData.months.forEach(monthData => {
            monthData.days.forEach(dayData => {
                const currentDate = new Date(dayData.date);

                if (currentDate >= nMonthsAgo && currentDate <= today) {
                    allData.push({
                        date: dayData.date,
                        displayXaxis: "",
                        value: dayData.value
                    });
                }
            });
        });
    });

    allData.sort((a, b) => new Date(a.date) - new Date(b.date));

    const totalData = allData.length;
    const sampledData = [];

    if (totalData <= maxDataPoints) {
        sampledData.push(...allData);
    } else {
        const interval = totalData / maxDataPoints;

        for (let i = 0; i < maxDataPoints; i++) {
            const index = Math.floor(i * interval);
            sampledData.push(allData[index]);
        }

        if (sampledData[sampledData.length - 1].date !== allData[totalData - 1].date) {
            sampledData[sampledData.length - 1] = allData[totalData - 1];
        }
    }

    sampledData.forEach((item, index) => {
        item.displayXaxis = formatDisplayDay(item.date, index);
    });

    return sampledData;
}

export const getYTDData = (chartData) => {
    const today = new Date();
    const currentYear = today.getFullYear();
    const startOfYear = new Date(currentYear, 0, 1);

    const currentYearData = chartData.find(item => item.year === currentYear);

    if (!currentYearData) return [];

    const ytdData = [];

    currentYearData.months.forEach(monthData => {
        monthData.days.forEach(dayData => {
            const dataDate = new Date(dayData.date);

            if (dataDate >= startOfYear && dataDate <= today) {
                ytdData.push({
                    date: dayData.date,
                    displayXaxis: formatDisplayDay(dayData.date, ytdData.length),
                    value: dayData.value
                });
            }
        });
    });

    return ytdData;
}

const formatDisplayXaxisYearly = (dateString, years, displayMode = 'auto', displayInterval = 1, dataIndex = 0) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const month = monthNames[date.getMonth()];
    const year = date.getFullYear();
    const monthIndex = date.getMonth();

    if (displayMode === 'auto') {
        if (years > 1) {
            if (day === 1) {
                return `${month} ${year}`;
            }
        } else {
            if (day === 1) {
                return `${month}`;
            }
        }
        return "";
    }

    if (displayMode === 'monthStart') {
        if (day === 1) {
            if (monthIndex % displayInterval === 0) {
                return years > 1 ? `${month} ${year}` : `${month}`;
            }
        }
        return "";
    }

    if (displayMode === 'dataInterval') {
        if (dataIndex % displayInterval === 0) {
            return years > 1 ? `${month} ${year}` : `${month}`;
        }
        return "";
    }

    if (displayMode === 'dayInterval') {
        if (dataIndex % displayInterval === 0) {
            return years > 1 ? `${month} ${day} ${year}` : `${month} ${day}`;
        }
        return "";
    }

    if (displayMode === 'quarterStart') {
        if (day === 1 && [0, 3, 6, 9].includes(monthIndex)) {
            return years > 1 ? `${month} ${year}` : `${month}`;
        }
        return "";
    }

    if (displayMode === '3years') {
        if (day === 1 && [0, 3, 6, 9].includes(monthIndex)) {
            return years > 1 ? `${year}` : `${month}`;
        }
        return "";
    }

    if (displayMode === 'yearStart') {
        if (monthIndex === 0) {
            return `${year}`;
        }
        return "";
    }

    return "";
};

export const getBackwardYearlyData = ({
    years = 1,
    intervalDays = 30,
    chartData = [],
    displayMode = 'auto',
    displayInterval = 1
}) => {
    const today = new Date();
    const startDate = new Date(today);
    startDate.setFullYear(today.getFullYear() - years);

    const yearlyData = [];
    let dayCounter = 0;

    const startYear = startDate.getFullYear();
    const endYear = today.getFullYear();

    for (let year = startYear; year <= endYear; year++) {
        const yearData = chartData.find(item => item.year === year);

        if (!yearData) continue;

        yearData.months.forEach(monthData => {
            monthData.days.forEach(dayData => {
                const dataDate = new Date(dayData.date);

                if (dataDate >= startDate && dataDate <= today) {
                    if (dayCounter % intervalDays === 0) {
                        yearlyData.push({
                            date: dayData.date,
                            displayXaxis: "",
                            value: dayData.value
                        });
                    }
                    dayCounter++;
                }
            });
        });
    }

    yearlyData.forEach((item, index) => {
        item.displayXaxis = formatDisplayXaxisYearly(
            item.date,
            years,
            displayMode,
            displayInterval,
            index
        );
    });

    return yearlyData;
};

const formatDisplayXaxisForAll = (dateString, dataIndex, totalYears, displayInterval) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const monthIndex = date.getMonth();
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    if (dataIndex % displayInterval !== 0) {
        return "";
    }

    if (totalYears <= 2) {
        return `${monthNames[monthIndex]} ${year}`;
    } else if (totalYears <= 5) {
        return `${monthNames[monthIndex]} ${year}`;
    } else {
        return `${year}`;
    }
};

// Get all data with sampling
export const getAllData = (chartData, options = {}) => {
    const {
        intervalDays = 10,
        maxDataPoints = 300,
        displayInterval = 10
    } = options;

    const firstYear = chartData[0]?.year;
    const lastYear = chartData[chartData.length - 1]?.year;

    if (!firstYear || !lastYear) return [];

    const totalYears = lastYear - firstYear + 1;

    const allData = [];
    let dayCounter = 0;

    chartData.forEach(yearData => {
        yearData.months.forEach(monthData => {
            monthData.days.forEach((dayData) => {
                if (dayCounter % intervalDays === 0) {
                    allData.push({
                        date: dayData.date,
                        displayXaxis: "",
                        value: dayData.value
                    });
                }
                dayCounter++;
            });
        });
    });

    let sampledData = allData;
    if (allData.length > maxDataPoints) {
        sampledData = [];
        const sampleInterval = Math.floor(allData.length / maxDataPoints);

        for (let i = 0; i < allData.length; i += sampleInterval) {
            sampledData.push(allData[i]);
        }

        const lastData = allData[allData.length - 1];
        if (sampledData[sampledData.length - 1].date !== lastData.date) {
            sampledData.push(lastData);
        }
    }

    sampledData.forEach((item, index) => {
        item.displayXaxis = formatDisplayXaxisForAll(
            item.date,
            index,
            totalYears,
            displayInterval
        );
    });

    return sampledData;
};

// Auto-adjust parameters based on total years
export const getAllDataAdaptive = (chartData) => {
    const firstYear = chartData[0]?.year;
    const lastYear = chartData[chartData.length - 1]?.year;

    if (!firstYear || !lastYear) return [];

    const totalYears = lastYear - firstYear + 1;

    let intervalDays, maxDataPoints, displayInterval;

    if (totalYears <= 2) {
        // 1-2 years: detailed data (weekly)
        intervalDays = 7;
        maxDataPoints = 104;
        displayInterval = 8;
    } else if (totalYears <= 5) {
        // 3-5 years: medium data (bi-weekly)
        intervalDays = 15;
        maxDataPoints = 120;
        displayInterval = 6;
    } else if (totalYears <= 10) {
        // 6-10 years: monthly data
        intervalDays = 30;
        maxDataPoints = 120;
        displayInterval = 10;
    } else {
        // >10 years: sparse data
        intervalDays = 10;
        maxDataPoints = 350;
        displayInterval = 39;
    }

    return getAllData(chartData, {
        intervalDays,
        maxDataPoints,
        displayInterval
    });
};

export const getCustomDateRangeData = (chartData, dateRange, options = {}) => {
    const {
        maxDataPoints = 60,
        displayInterval = 5
    } = options;

    let fromDate = new Date(dateRange.from);
    let toDate = new Date(dateRange.to);

    if (isNaN(fromDate.getTime()) || isNaN(toDate.getTime())) {
        return [];
    }

    // Normalize to date only (remove time)
    fromDate.setHours(0, 0, 0, 0);
    toDate.setHours(23, 59, 59, 999);

    // ✅ DETEKSI SINGLE DATE: Jika from dan to sama
    const fromDateOnly = new Date(dateRange.from);
    fromDateOnly.setHours(0, 0, 0, 0);

    const toDateOnly = new Date(dateRange.to);
    toDateOnly.setHours(0, 0, 0, 0);

    const isSingleDate = fromDateOnly.getTime() === toDateOnly.getTime();

    if (isSingleDate) {
        console.log("Single date selected:", fromDateOnly.toISOString().split('T')[0]);
        return getSingleDateData(chartData, fromDateOnly);
    }

    // If toDate is today, subtract 1 day
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (toDateOnly.getTime() === today.getTime()) {
        toDate.setDate(toDate.getDate() - 1);
    }

    const diffTime = Math.abs(toDate - fromDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const allData = [];

    chartData.forEach(yearData => {
        yearData.months.forEach(monthData => {
            monthData.days.forEach(dayData => {
                const dataDate = new Date(dayData.date);
                dataDate.setHours(0, 0, 0, 0);

                if (dataDate >= fromDate && dataDate <= toDate) {
                    allData.push({
                        date: dayData.date,
                        displayXaxis: "",
                        value: dayData.value
                    });
                }
            });
        });
    });

    allData.sort((a, b) => new Date(a.date) - new Date(b.date));

    let sampledData = allData;

    if (allData.length > maxDataPoints) {
        sampledData = [];
        const sampleInterval = Math.floor(allData.length / maxDataPoints);

        for (let i = 0; i < allData.length; i += sampleInterval) {
            sampledData.push(allData[i]);
        }

        const lastData = allData[allData.length - 1];
        if (sampledData[sampledData.length - 1].date !== lastData.date) {
            sampledData.push(lastData);
        }
    }

    sampledData.forEach((item, index) => {
        item.displayXaxis = formatDisplayXaxisCustomRange(
            item.date,
            index,
            diffDays,
            displayInterval
        );
    });

    return sampledData;
};

// ✅ FUNGSI BARU: Handle Single Date Selection
const getSingleDateData = (chartData, selectedDate) => {
    const selectedDateStr = selectedDate.toISOString().split('T')[0];

    // Hitung tanggal sebelum dan sesudah
    const beforeDate = new Date(selectedDate);
    beforeDate.setDate(beforeDate.getDate() - 1);
    const beforeDateStr = beforeDate.toISOString().split('T')[0];

    const afterDate = new Date(selectedDate);
    afterDate.setDate(afterDate.getDate() + 1);
    const afterDateStr = afterDate.toISOString().split('T')[0];

    console.log("Looking for dates:", beforeDateStr, selectedDateStr, afterDateStr);

    const result = [];

    // Cari 3 data: before, selected, after
    chartData.forEach(yearData => {
        yearData.months.forEach(monthData => {
            monthData.days.forEach(dayData => {
                if (dayData.date === beforeDateStr ||
                    dayData.date === selectedDateStr ||
                    dayData.date === afterDateStr) {
                    result.push({
                        date: dayData.date,
                        displayXaxis: "",
                        value: dayData.value,
                        isSelected: dayData.date === selectedDateStr
                    });
                }
            });
        });
    });

    // Sort berdasarkan tanggal
    result.sort((a, b) => new Date(a.date) - new Date(b.date));

    // ✅ Set displayXaxis hanya untuk tanggal yang dipilih (index 1)
    result.forEach((item, index) => {
        if (item.isSelected) {
            item.displayXaxis = formatSingleDateLabel(item.date);
        } else {
            item.displayXaxis = "";
        }
    });

    console.log("Single date result:", result);
    return result;
};

// Helper: Format label untuk single date
const formatSingleDateLabel = (dateString) => {
    const date = new Date(dateString);
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const day = date.getDate();
    const month = monthNames[date.getMonth()];

    return `${month} ${day}`;
};

// Format display label for custom range
const formatDisplayXaxisCustomRange = (dateString, dataIndex, diffDays, displayInterval) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const monthIndex = date.getMonth();
    const year = date.getFullYear();
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    if (dataIndex % displayInterval !== 0) {
        return "";
    }

    if (diffDays <= 7) {
        return `${monthNames[monthIndex]} ${day}`;
    } else if (diffDays <= 30) {
        return `${monthNames[monthIndex]} ${day}`;
    } else if (diffDays <= 90) {
        return `${monthNames[monthIndex]} ${day}`;
    } else if (diffDays <= 365) {
        return `${monthNames[monthIndex]} ${year}`;
    } else {
        return `${monthNames[monthIndex]} ${year}`;
    }
};

export const setMaxDataAndIntervalCustomDate = ({ from, to }) => {
    const fromDate = new Date(from);
    const toDate = new Date(to);
    console.log("FROM", from);
    console.log("to", to);
    const MS_PER_DAY = 24 * 60 * 60 * 1000;

    const diffDays = Math.floor((toDate - fromDate) / MS_PER_DAY) + 1;
    console.log("difdays", diffDays);

    let maxDataPoints, displayInterval;

    // ✅ Handle single date (diffDays = 0 atau 1)
    if (diffDays <= 1) {
        maxDataPoints = 3;    // 3 data points (before, selected, after)
        displayInterval = 2;  // Label hanya di tengah (index 1)
        return { maxDataPoints, displayInterval };
    }

    // 1-7 days (weekly)
    if (diffDays <= 10) {
        maxDataPoints = diffDays;
        displayInterval = 1;
    }
    // 8-14 days (bi-weekly)
    else if (diffDays <= 16) {
        maxDataPoints = diffDays;
        displayInterval = 2;
    }
    // 15-30 days (monthly)
    else if (diffDays <= 30) {
        maxDataPoints = 30;
        displayInterval = 5;
    }
    // 31-60 days (2 months)
    else if (diffDays <= 60) {
        maxDataPoints = 60;
        displayInterval = 10;
    }
    // 61-90 days (3 months)
    else if (diffDays <= 90) {
        maxDataPoints = 60;
        displayInterval = 10;
    }
    // 91-180 days (6 months)
    else if (diffDays <= 180) {
        maxDataPoints = 80;
        displayInterval = 10;
    }
    // 181-365 days (1 year)
    else if (diffDays <= 365) {
        maxDataPoints = 100;
        displayInterval = 12;
    }
    // 366-730 days (2 years)
    else if (diffDays <= 730) {
        maxDataPoints = 120;
        displayInterval = 15;
    }
    // 731-1095 days (3 years)
    else if (diffDays <= 1095) {
        maxDataPoints = 120;
        displayInterval = 15;
    }
    // 1096-1825 days (5 years)
    else if (diffDays <= 1825) {
        maxDataPoints = 120;
        displayInterval = 15;
    }
    // 1826-3650 days (10 years)
    else if (diffDays <= 3650) {
        maxDataPoints = 120;
        displayInterval = 12;
    }
    // 3651-5475 days (15 years)
    else if (diffDays <= 5475) {
        maxDataPoints = 120;
        displayInterval = 12;
    }
    // 5476-7300 days (20 years)
    else if (diffDays <= 7300) {
        maxDataPoints = 120;
        displayInterval = 12;
    }
    // >7300 days (>20 years)
    else {
        maxDataPoints = 150;
        displayInterval = 15;
    }

    return { maxDataPoints, displayInterval };
};



// Get 1 day data (2 points: yesterday & today)
export const get1DayData = (chartData) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const todayStr = today.toISOString().split('T')[0];
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    const result = [];
    let todayDataFound = false;
    let yesterdayDataFound = false;

    chartData.forEach(yearData => {
        yearData.months.forEach(monthData => {
            monthData.days.forEach(dayData => {
                if (dayData.date === todayStr) {
                    todayDataFound = true;
                    result.push({
                        date: dayData.date,
                        value: dayData.value,
                        displayXaxis: format1DLabel(dayData.date),
                        isToday: true
                    });
                }
                if (dayData.date === yesterdayStr) {
                    yesterdayDataFound = true;
                    result.push({
                        date: dayData.date,
                        value: dayData.value,
                        displayXaxis: format1DLabel(dayData.date),
                        isToday: false
                    });
                }
            });
        });
    });

    // If today's or yesterday's data not available, fetch last 2 available days
    if (!todayDataFound || !yesterdayDataFound) {
        return getLast2AvailableDays(chartData);
    }

    result.sort((a, b) => new Date(a.date) - new Date(b.date));

    return result;
};

// Get last 2 available days from database
const getLast2AvailableDays = (chartData) => {
    const allDays = [];

    chartData.forEach(yearData => {
        yearData.months.forEach(monthData => {
            monthData.days.forEach(dayData => {
                allDays.push({
                    date: dayData.date,
                    value: dayData.value,
                    displayXaxis: format1DLabel(dayData.date)
                });
            });
        });
    });

    allDays.sort((a, b) => new Date(a.date) - new Date(b.date));
    const last2 = allDays.slice(-2);

    return last2;
};

// Format label for 1D view
const format1DLabel = (dateString) => {
    const date = new Date(dateString);
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const day = date.getDate();
    const month = monthNames[date.getMonth()];

    return `${month} ${day}`;
};