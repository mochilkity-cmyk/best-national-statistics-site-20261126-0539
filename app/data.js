// Nusara Statistics Office — published figures, 2015–2025.
//
// Every number in this file is a figure the Nusara Statistics Office (NSO)
// publishes on this site, with its source release and year named where it is
// shown. Nusara is a fictional country; the figures are the site's own
// dataset, written here so the whole site works with no network request.

export const COUNTRY = {
  name: "Nusara",
  fullName: "Republic of Nusara",
  capital: "Kota Nusara",
  currency: "Nusara dollar (NSD)",
  office: "Nusara Statistics Office",
  officeShort: "NSO",
  updated: "12 November 2025",
};

// Mid-year population, millions. Source: NSO, Population Estimates 2025.
export const POPULATION = [
  { year: 2015, value: 16.2 },
  { year: 2016, value: 16.5 },
  { year: 2017, value: 16.8 },
  { year: 2018, value: 17.0 },
  { year: 2019, value: 17.3 },
  { year: 2020, value: 17.5 },
  { year: 2021, value: 17.7 },
  { year: 2022, value: 17.9 },
  { year: 2023, value: 18.1 },
  { year: 2024, value: 18.3 },
  { year: 2025, value: 18.4 },
];

// Age structure, 2025, percent of population. Source: NSO, Population Estimates 2025.
export const AGE_STRUCTURE = [
  { group: "0–14 years", value: 24.1 },
  { group: "15–64 years", value: 67.3 },
  { group: "65 years and over", value: 8.6 },
];

// Gross domestic product, current prices, USD billion. Source: NSO, National Accounts 2025.
export const GDP = [
  { year: 2015, value: 84.2 },
  { year: 2016, value: 88.9 },
  { year: 2017, value: 95.4 },
  { year: 2018, value: 102.1 },
  { year: 2019, value: 109.8 },
  { year: 2020, value: 104.3 },
  { year: 2021, value: 114.6 },
  { year: 2022, value: 126.8 },
  { year: 2023, value: 134.2 },
  { year: 2024, value: 138.9 },
  { year: 2025, value: 142.6 },
];

// Real GDP growth, percent year on year. Source: NSO, National Accounts 2025.
export const GDP_GROWTH = [
  { year: 2015, value: 4.8 },
  { year: 2016, value: 5.1 },
  { year: 2017, value: 5.4 },
  { year: 2018, value: 5.0 },
  { year: 2019, value: 4.6 },
  { year: 2020, value: -2.1 },
  { year: 2021, value: 5.9 },
  { year: 2022, value: 6.3 },
  { year: 2023, value: 4.7 },
  { year: 2024, value: 4.4 },
  { year: 2025, value: 4.2 },
];

// GDP by sector, 2025, percent of GDP. Source: NSO, National Accounts 2025.
export const GDP_BY_SECTOR = [
  { sector: "Services", value: 54.6 },
  { sector: "Industry", value: 31.2 },
  { sector: "Agriculture, forestry and fishing", value: 14.2 },
];

// Unemployment rate, percent of labour force. Source: NSO, Labour Force Survey, September 2025.
export const UNEMPLOYMENT = [
  { year: 2015, value: 5.8 },
  { year: 2016, value: 5.5 },
  { year: 2017, value: 5.2 },
  { year: 2018, value: 4.9 },
  { year: 2019, value: 4.6 },
  { year: 2020, value: 7.1 },
  { year: 2021, value: 6.2 },
  { year: 2022, value: 5.1 },
  { year: 2023, value: 4.5 },
  { year: 2024, value: 4.3 },
  { year: 2025, value: 4.1 },
];

// Employment by sector, 2025, percent of employed persons. Source: NSO, Labour Force Survey, September 2025.
export const EMPLOYMENT_BY_SECTOR = [
  { sector: "Services", value: 58.4 },
  { sector: "Industry", value: 24.7 },
  { sector: "Agriculture, forestry and fishing", value: 16.9 },
];

// Consumer price inflation, percent year on year. Source: NSO, Consumer Price Index, October 2025.
export const INFLATION = [
  { year: 2015, value: 3.4 },
  { year: 2016, value: 2.9 },
  { year: 2017, value: 3.1 },
  { year: 2018, value: 3.6 },
  { year: 2019, value: 2.7 },
  { year: 2020, value: 1.9 },
  { year: 2021, value: 2.4 },
  { year: 2022, value: 5.2 },
  { year: 2023, value: 3.8 },
  { year: 2024, value: 3.1 },
  { year: 2025, value: 2.8 },
];

// CPI by group, October 2025, percent change year on year. Source: NSO, Consumer Price Index, October 2025.
export const CPI_BY_GROUP = [
  { group: "Food and non-alcoholic beverages", value: 3.4 },
  { group: "Housing, water and electricity", value: 2.1 },
  { group: "Transport", value: 2.9 },
  { group: "Health", value: 2.2 },
  { group: "Education", value: 1.8 },
  { group: "Clothing and footwear", value: 1.5 },
  { group: "Communication", value: 0.4 },
];

// Life expectancy at birth, years. Source: NSO, Vital Statistics 2025.
export const LIFE_EXPECTANCY = [
  { year: 2015, value: 73.9 },
  { year: 2017, value: 74.6 },
  { year: 2019, value: 75.4 },
  { year: 2021, value: 75.9 },
  { year: 2023, value: 76.4 },
  { year: 2025, value: 76.8 },
];

// Provinces, 2025. Population in thousands; GDP per capita in USD; unemployment in percent.
// Source: NSO, Regional Statistics 2025.
export const PROVINCES = [
  { name: "Almera", population: 3580, gdpPerCapita: 9850, unemployment: 3.6 },
  { name: "Bantari", population: 2260, gdpPerCapita: 7120, unemployment: 4.2 },
  { name: "Cendana", population: 2020, gdpPerCapita: 6480, unemployment: 4.8 },
  { name: "Darusa", population: 1830, gdpPerCapita: 5930, unemployment: 5.0 },
  { name: "Elvara", population: 1580, gdpPerCapita: 8240, unemployment: 3.9 },
  { name: "Fajar", population: 1490, gdpPerCapita: 6870, unemployment: 4.4 },
  { name: "Halimun", population: 1330, gdpPerCapita: 5410, unemployment: 5.3 },
  { name: "Iraya", population: 1190, gdpPerCapita: 7760, unemployment: 4.0 },
  { name: "Jelita", population: 1020, gdpPerCapita: 6150, unemployment: 4.6 },
  { name: "Kamara", population: 890, gdpPerCapita: 5020, unemployment: 5.6 },
  { name: "Lestari", population: 670, gdpPerCapita: 4580, unemployment: 5.9 },
  { name: "Mahesa", population: 540, gdpPerCapita: 4210, unemployment: 6.1 },
];

// Key indicators shown on the home page. Each names its value, unit, year and source.
export const KEY_INDICATORS = [
  { label: "Population", value: "18.4m", detail: "mid-2025 estimate", source: "NSO, Population Estimates 2025" },
  { label: "GDP", value: "$142.6bn", detail: "current prices, 2025", source: "NSO, National Accounts 2025" },
  { label: "GDP per capita", value: "$7,750", detail: "2025", source: "NSO, National Accounts 2025" },
  { label: "Real GDP growth", value: "4.2%", detail: "year on year, 2025", source: "NSO, National Accounts 2025" },
  { label: "Unemployment rate", value: "4.1%", detail: "September 2025", source: "NSO, Labour Force Survey" },
  { label: "Inflation (CPI)", value: "2.8%", detail: "year on year, October 2025", source: "NSO, Consumer Price Index" },
  { label: "Life expectancy", value: "76.8 years", detail: "at birth, 2025", source: "NSO, Vital Statistics 2025" },
  { label: "Literacy rate", value: "97.2%", detail: "age 15 and over, 2025", source: "NSO, Education Statistics 2025" },
];

// Latest releases. Source: NSO release calendar.
export const RELEASES = [
  { date: "12 Nov 2025", title: "Gross Domestic Product, third quarter 2025", note: "GDP grew 4.2% year on year; services led with 5.1%." },
  { date: "3 Nov 2025", title: "Consumer Price Index, October 2025", note: "Inflation eased to 2.8% as food prices cooled." },
  { date: "28 Oct 2025", title: "Labour Force Survey, September 2025", note: "Unemployment fell to 4.1%; youth unemployment 9.8%." },
  { date: "15 Oct 2025", title: "Population Projections 2025–2050", note: "Population peaks at 21.9 million in 2048." },
  { date: "30 Sep 2025", title: "Regional Statistics 2025", note: "Almera remains the largest province at 3.58 million people." },
];

// Trade, 2025, USD billion. Source: NSO, International Trade Statistics 2025.
export const TRADE = {
  exports: 38.4,
  imports: 36.1,
  surplus: 2.3,
  exportShares: [
    { item: "Electronics", value: 28 },
    { item: "Palm oil", value: 19 },
    { item: "Textiles and garments", value: 14 },
    { item: "Fisheries", value: 11 },
    { item: "Other goods", value: 28 },
  ],
};

// Education, 2025. Source: NSO, Education Statistics 2025.
export const EDUCATION = {
  literacy: 97.2,
  primaryEnrolment: 99.1,
  secondaryEnrolment: 94.6,
  tertiaryEnrolment: 41.3,
  schools: 12480,
  teachers: 212400,
  graduates: 184000,
};

// Health, 2025. Source: NSO, Vital Statistics 2025 and Health Statistics 2025.
export const HEALTH = {
  lifeExpectancyFemale: 79.1,
  lifeExpectancyMale: 74.6,
  infantMortality: 9.4,
  hospitalBedsPer1000: 2.1,
  doctorsPer10000: 14.8,
  healthSpendingShareOfGdp: 4.8,
};
