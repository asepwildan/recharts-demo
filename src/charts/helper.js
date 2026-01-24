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
    const today = new Date(); // Otomatis ambil tanggal sekarang
    const currentYear = today.getFullYear(); // Otomatis ambil tahun sekarang
    const startOfYear = new Date(currentYear, 0, 1); // 1 Januari tahun ini

    // Cari data tahun sekarang (dinamis)
    const currentYearData = chartData.find(item => item.year === currentYear);

    if (!currentYearData) return [];

    const ytdData = [];

    // Loop through bulan-bulan di tahun sekarang
    currentYearData.months.forEach(monthData => {
        monthData.days.forEach(dayData => {
            const dataDate = new Date(dayData.date);

            // Cek apakah tanggal berada di antara 1 Jan dan hari ini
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



// const last3Months = getLastNMonthsData(allData, { months: 3 });
// const last6Months = getLastNMonthsData(allData, { months: 6 });
// const lastYear = getLastNMonthsData(allData, { months: 12 });


// Helper function untuk format displayXaxis untuk data tahunan
const formatDisplayXaxisYearly = (dateString, years, displayMode = 'auto', displayInterval = 1, dataIndex = 0) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const month = monthNames[date.getMonth()];
    const year = date.getFullYear();
    const monthIndex = date.getMonth(); // 0-11

    // Mode 'auto' - default behavior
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

    // Mode 'monthStart' - tampilkan setiap awal bulan
    if (displayMode === 'monthStart') {
        if (day === 1) {
            // Tampilkan setiap N bulan berdasarkan displayInterval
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

    // Mode 'dayInterval' - tampilkan setiap kelipatan index data
    if (displayMode === 'dayInterval') {
        // Gunakan dataIndex untuk menentukan kelipatan, bukan day
        if (dataIndex % displayInterval === 0) {
            return years > 1 ? `${month} ${day} ${year}` : `${month} ${day}`;
        }
        return "";
    }

    // Mode 'quarterStart' - tampilkan setiap awal quarter (Jan, Apr, Jul, Oct)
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

    // Update displayXaxis berdasarkan index data yang sudah di-filter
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

    // ✅ Cek apakah index ini harus menampilkan label
    if (dataIndex % displayInterval !== 0) {
        return "";
    }

    // ✅ Format label berdasarkan total tahun
    if (totalYears <= 2) {
        return `${monthNames[monthIndex]} ${year}`;

    } else if (totalYears <= 5) {
        return `${monthNames[monthIndex]} ${year}`;

    } else {
        // >5 tahun: Tampilkan tahun saja
        // ✅ SIMPLE FIX: Langsung tampilkan tahun tanpa cek bulan
        return `${year}`;
    }
};


// ========== MAIN FUNCTION: GET ALL DATA ==========
export const getAllData = (chartData, options = {}) => {
    const {
        intervalDays = 10,      // Ambil data setiap berapa hari
        maxDataPoints = 300,    // Maksimal berapa data points di chart
        displayInterval = 10    // Tampilkan label setiap berapa data
    } = options;

    // ✅ STEP 1: Ambil tahun pertama dan terakhir
    const firstYear = chartData[0]?.year;
    const lastYear = chartData[chartData.length - 1]?.year;

    if (!firstYear || !lastYear) return [];

    const totalYears = lastYear - firstYear + 1;

    // ✅ STEP 2: Kumpulkan semua data dengan sampling
    const allData = [];
    let dayCounter = 0;

    chartData.forEach(yearData => {
        yearData.months.forEach(monthData => {
            monthData.days.forEach((dayData) => {
                // Ambil data setiap intervalDays (misal setiap 30 hari)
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

    // ✅ STEP 3: Jika data masih terlalu banyak, sampling lagi
    let sampledData = allData;
    if (allData.length > maxDataPoints) {
        sampledData = [];
        const sampleInterval = Math.floor(allData.length / maxDataPoints);

        for (let i = 0; i < allData.length; i += sampleInterval) {
            sampledData.push(allData[i]);
        }

        // Pastikan data terakhir selalu ada
        const lastData = allData[allData.length - 1];
        if (sampledData[sampledData.length - 1].date !== lastData.date) {
            sampledData.push(lastData);
        }
    }

    // ✅ STEP 4: Format displayXaxis untuk setiap data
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


// ========== ADAPTIVE FUNCTION: AUTO-ADJUST PARAMETERS ==========
export const getAllDataAdaptive = (chartData) => {
    // ✅ STEP 1: Hitung total tahun
    const firstYear = chartData[0]?.year;
    const lastYear = chartData[chartData.length - 1]?.year;

    if (!firstYear || !lastYear) return [];

    const totalYears = lastYear - firstYear + 1;

    // ✅ STEP 2: Tentukan parameter berdasarkan total tahun
    let intervalDays, maxDataPoints, displayInterval;

    if (totalYears <= 2) {
        // ========== 1-2 TAHUN: DATA DETAIL ==========
        intervalDays = 7;       // Ambil data setiap 7 hari (weekly)
        maxDataPoints = 104;    // ~2 tahun × 52 minggu
        displayInterval = 8;    // Label setiap 8 data (~2 bulan sekali)
        // Hasil: ~104 data points, ~13 labels
        // Label: "Jan 2024", "Mar 2024", "May 2024", ...

    } else if (totalYears <= 5) {
        // ========== 3-5 TAHUN: DATA MEDIUM ==========
        intervalDays = 15;      // Ambil data setiap 15 hari (bi-weekly)
        maxDataPoints = 120;    // ~5 tahun × 24 data per tahun
        displayInterval = 6;    // Label setiap 6 data (~quarter)
        // Hasil: ~120 data points, ~20 labels
        // Label: "Jan 2021", "Apr 2021", "Jul 2021", ...

    } else if (totalYears <= 10) {
        // ========== 6-10 TAHUN: DATA MONTHLY ==========
        intervalDays = 30;      // Ambil data setiap 30 hari (monthly)
        maxDataPoints = 120;    // ~10 tahun × 12 bulan
        displayInterval = 10;   // Label setiap 10 data (~yearly)
        // Hasil: ~120 data points, ~12 labels
        // Label: "2016", "2017", "2018", ...

    } else {
        // ========== >10 TAHUN: DATA SPARSE ==========
        intervalDays = 10;      // Ambil data setiap 60 hari (bi-monthly)
        maxDataPoints = 350;    // Tetap 120 data max
        displayInterval = 39;    // Label setiap 6 data (~yearly)
        // Hasil: ~120 data points, ~20 labels
        // Label: "2010", "2012", "2014", ...
    }

    // ✅ STEP 3: Panggil getAllData dengan parameter yang sudah ditentukan
    return getAllData(chartData, {
        intervalDays,
        maxDataPoints,
        displayInterval
    });
};