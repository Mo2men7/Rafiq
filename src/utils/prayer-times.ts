import {
  CalculationMethod,
  CalculationParameters,
  Coordinates,
  Madhab,
  PrayerTimes,
  SunnahTimes,
} from "adhan";

export type MethodKey =
  | "egyptian"
  | "mwl"
  | "ummAlQura"
  | "karachi"
  | "northAmerica"
  | "dubai"
  | "kuwait"
  | "qatar"
  | "singapore"
  | "tehran"
  | "turkey";

export const METHODS: Record<MethodKey, () => CalculationParameters> = {
  egyptian: () => CalculationMethod.Egyptian(),
  mwl: () => CalculationMethod.MuslimWorldLeague(),
  ummAlQura: () => CalculationMethod.UmmAlQura(),
  karachi: () => CalculationMethod.Karachi(),
  northAmerica: () => CalculationMethod.NorthAmerica(),
  dubai: () => CalculationMethod.Dubai(),
  kuwait: () => CalculationMethod.Kuwait(),
  qatar: () => CalculationMethod.Qatar(),
  singapore: () => CalculationMethod.Singapore(),
  tehran: () => CalculationMethod.Tehran(),
  turkey: () => CalculationMethod.Turkey(),
};

export type PrayerKey =
  | "fajr"
  | "sunrise"
  | "duhaStart"
  | "duhaEnd"
  | "dhuhr"
  | "asr"
  | "maghrib"
  | "isha"
  | "midnight"
  | "lastThird"
  | "nextFajr";

export type PrayerRow = {
  key: PrayerKey;
  label: string;
  at: Date;
  fard: boolean;
};

const DUHA_START_AFTER_SUNRISE_MIN = 15;
const DUHA_END_BEFORE_DHUHR_MIN = 5;

export const PRAYER_LABELS: Record<PrayerKey, string> = {
  fajr: "الفجر",
  sunrise: "الشروق",
  duhaStart: "بداية وقت الضحى",
  duhaEnd: "نهاية وقت الضحى",
  dhuhr: "الظهر",
  asr: "العصر",
  maghrib: "المغرب",
  isha: "العشاء",
  midnight: "منتصف الليل",
  lastThird: "ثلث الليل الأخير",
  nextFajr: "فجر اليوم التالي",
};

const FARD: PrayerKey[] = ["fajr", "dhuhr", "asr", "maghrib", "isha"];
const ORDER: PrayerKey[] = [
  "fajr",
  "sunrise",
  "duhaStart",
  "duhaEnd",
  "dhuhr",
  "asr",
  "maghrib",
  "isha",
  "midnight",
  "lastThird",
  "nextFajr",
];

const addMinutes = (d: Date, m: number) => new Date(d.getTime() + m * 60_000);

export type DayTimes = {
  rows: PrayerRow[];
  byKey: Record<PrayerKey, Date>;
  current: PrayerKey | null;
  next: { key: PrayerKey; at: Date };
};

export function computeDay(
  coords: { latitude: number; longitude: number },
  date: Date = new Date(),
  method: MethodKey = "egyptian",
): DayTimes | null {
  const coordinates = new Coordinates(coords.latitude, coords.longitude);
  const params = METHODS[method]();
  params.madhab = Madhab.Shafi;

  const today = new PrayerTimes(coordinates, date, params);
  if (!isFinite(today.fajr.getTime()) || !isFinite(today.isha.getTime()))
    return null;

  const tomorrowDate = new Date(date.getTime());
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  const tomorrow = new PrayerTimes(coordinates, tomorrowDate, params);

  const sunnah = new SunnahTimes(today);

  const byKey: Record<PrayerKey, Date> = {
    fajr: today.fajr,
    sunrise: today.sunrise,
    duhaStart: addMinutes(today.sunrise, DUHA_START_AFTER_SUNRISE_MIN),
    duhaEnd: addMinutes(today.sunrise, -DUHA_END_BEFORE_DHUHR_MIN),
    dhuhr: today.dhuhr,
    asr: today.asr,
    maghrib: today.maghrib,
    isha: today.isha,
    midnight: sunnah.middleOfTheNight,
    lastThird: sunnah.lastThirdOfTheNight,
    nextFajr: tomorrow.fajr,
  };

  const rows: PrayerRow[] = ORDER.map((key) => ({
    key,
    label: PRAYER_LABELS[key],
    at: byKey[key],
    fard: FARD.includes(key),
  }));

  return { rows, byKey, ...locate(byKey, new Date()) };
}

export function locate(byKey: Record<PrayerKey, Date>, now: Date) {
  const windows: PrayerKey[] = ["fajr", "dhuhr", "asr", "maghrib", "isha"];
  const t = now.getTime();

  let current: PrayerKey | null = null;
  for (const key of windows) {
    if (t >= byKey[key].getTime()) current = key;
  }

  const upcoming = windows
    .filter((key) => byKey[key].getTime() > t)
    .map((key) => ({ key, at: byKey[key] }));

  const next = upcoming[0] ?? {
    key: "fajr" as PrayerKey,
    at: byKey.nextFajr,
  };

  return { current, next };
}

export function timeUntil(target: Date, now: Date = new Date()) {
  const diff = Math.max(0, target.getTime() - now.getTime());
  const h = Math.floor(diff / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  return {
    hours: h,
    minutes: m,
    text: h > 0 ? `باقي ${h} س و ${m} د` : `باقي ${m} د`,
  };
}

export function formatTime(
  date: Date,
  timeZone = "Africa/Cairo",
  latinDigits = false,
) {
  const locale = latinDigits ? "ar-EG-u-nu-latn" : "ar-EG";
  return new Intl.DateTimeFormat(locale, {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

export function dayKey(
  coords: { latitude: number; longitude: number },
  date: Date,
  method: MethodKey,
) {
  const d = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  return `${d}|${coords.latitude.toFixed(3)}|${coords.longitude.toFixed(3)}|${method}`;
}
