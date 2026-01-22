export function getLast30DaysData_Interval5(jsonData, endDate = new Date()) {
    const today = new Date(endDate);
    const thirtyDaysAgo = new Date(today);
    thirtyDaysAgo.setDate(today.getDate() - 30);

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



// const last3Months = getLastNMonthsData(allData, { months: 3 });
// const last6Months = getLastNMonthsData(allData, { months: 6 });
// const lastYear = getLastNMonthsData(allData, { months: 12 });

