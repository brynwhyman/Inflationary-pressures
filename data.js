// Every number the page uses lives here.

window.DATA = {
  price: 20,        // NZ$ per gram, every year
  gramsPerWeek: 50, // what Darren sells
  hours: 60,        // paid hours a week the Living Wage assumes for 2 adults + 2 children

  // NZ consumer price index, 2015 = 100. Yearly averages from Stats NZ via FRED
  // (NZLCPIALLAINMEI). 2025 is the average of its four quarters and 2026 is the
  // September quarter, both carried forward using published quarterly changes.
  cpi: {
    2000: 71.33, 2001: 73.21, 2002: 75.16, 2003: 76.48, 2004: 78.23,
    2005: 80.61, 2006: 83.32, 2007: 85.30, 2008: 88.68, 2009: 90.56,
    2010: 92.64, 2011: 96.37, 2012: 97.39, 2013: 98.50, 2014: 99.71,
    2015: 100.00, 2016: 100.65, 2017: 102.51, 2018: 104.15, 2019: 105.83,
    2020: 107.65, 2021: 111.89, 2022: 119.92, 2023: 126.79, 2024: 130.50,
    2025: 134.16, 2026: 139.85,
  },

  // Living Wage, NZ$ per hour, by the year each rate took effect.
  // 2014 to 2016 are estimates: even steps between the 2013 and 2017 rates.
  // Before 2013 there was no Living Wage, so main.js works 2013 back using cpi.
  livingWage: {
    2013: 18.40, 2014: 18.85, 2015: 19.30, 2016: 19.75, 2017: 20.20,
    2018: 20.55, 2019: 21.15, 2020: 22.10, 2021: 22.75, 2022: 23.65,
    2023: 26.00, 2024: 27.80, 2025: 28.95, 2026: 29.90,
  },
};
