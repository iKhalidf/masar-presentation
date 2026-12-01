export const references = {
  masarApp: 'https://m40aha.github.io/oejn-noise-population/map2-copilot/',
  noiseMap: 'https://m40aha.github.io/oejn-noise-population/map3d/',
  projectRepository: 'https://github.com/M40aha/oejn-noise-population',
  repository: 'https://github.com/M-AlGhazali/Research-and-Innovation-department-SANS-project',
  airportTraffic: 'https://www.stats.gov.sa/en/w/news/191',
  sustainabilityReport: 'https://api.sans.com.sa/ccms/media/reports/esg/sans_esg_2025_en.pdf',
}

export const departures = {
  runways: ['34C', '34L'],
  routesPerRunway: 8,
  aircraft: ['A320', 'A20N', 'B77W'],
  co2PerKg: 3.16,
  example: {
    sid: 'ISLAM 2W',
    runway: '34C',
    aircraft: 'A320',
    co2Kg: 2_033,
    neighbourhood: 'South Abhur',
    neighbourhoodArabic: 'أبحر الجنوبية',
    peakDb: 70,
    departuresPerDay: 10,
    fuelTonnesPerDay: 6.4,
    co2TonnesPerDay: 20,
  },
} as const

export const routeCount = departures.runways.length * departures.routesPerRunway
export const caseCount = routeCount * departures.aircraft.length
