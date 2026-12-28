export interface Economy {
  name: string;
  flag: string;
  currencyCode: string;
  gdpNominal: number;
  gdpNominalRank: number;
  gdpPpp: number;
  gdpPppRank: number;
  goldReserves: number;
  goldReservesRank: number;
  foreignReserves: number;
  foreignReservesRank: number;
  totalDebt: number;
  totalDebtRatioOfGdp: number;
  totalDebtRank: number;
  population: number;
  debtPerCapita: number;
}

export interface CurrencyDetail {
  flag: string;
  name: string;
  sign: string;
}

export interface Translation {
  welcomeTitle: string;
  welcomeDesc: string;
  appSubtitle: string;
  enterPin: string;
  pinDesc: string;
  pinHint: string;
  wrongPin: string;
  converter: string;
  rates: string;
  economy: string;
  settings: string;
  admin: string;
  from: string;
  to: string;
  amount: string;
  clear: string;
  convert: string;
  swap: string;
  history: string;
  emptyHistory: string;
  setAlert: string;
  alertHeading: string;
  alertValue: string;
  alertSaved: string;
  customAlertTriggered: string;
  dismiss: string;
  searchCur: string;
  gdp: string;
  debtGdp: string;
  goldRes: string;
  foreignRes: string;
  debtCapita: string;
  population: string;
  rank: string;
  theme: string;
  language: string;
  decimal: string;
  darkMode: string;
  downloadApk: string;
  downloadApkDesc: string;
  googleSignIn: string;
  googleSignInVerify: string;
  useAnotherAcc: string;
  welcomeAdmin: string;
  sponsorAds: string;
  activeAd: string;
  customAdText: string;
  toggleAds: string;
  mockModifier: string;
  applyMultiplier: string;
  close: string;
}

export interface ThemePalette {
  bg: string;
  cardBg: string;
  accent: string;
  accentHover: string;
  accentLight: string;
  btnAccent: string;
  ring: string;
  badge: string;
}

export interface ConversionHistoryItem {
  from: string;
  to: string;
  amount: string;
  converted: string;
  date: string;
}

export interface AlertThreshold {
  id: number;
  from: string;
  to: string;
  target: number;
  direction: "above" | "below";
}
