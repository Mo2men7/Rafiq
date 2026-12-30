export type City = {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  timeZone: string;
};

export const CITIES: City[] = [
  {
    id: "cairo",
    name: "القاهرة",
    latitude: 30.0444,
    longitude: 31.2357,
    timeZone: "Africa/Cairo",
  },
  {
    id: "portsaid",
    name: "بورسعيد",
    latitude: 31.2653,
    longitude: 32.3019,
    timeZone: "Africa/Cairo",
  },
  {
    id: "giza",
    name: "الجيزة",
    latitude: 30.0131,
    longitude: 31.2089,
    timeZone: "Africa/Cairo",
  },
  {
    id: "alexandria",
    name: "الإسكندرية",
    latitude: 31.2001,
    longitude: 29.9187,
    timeZone: "Africa/Cairo",
  },
  {
    id: "damietta",
    name: "دمياط",
    latitude: 31.4165,
    longitude: 31.8133,
    timeZone: "Africa/Cairo",
  },
  {
    id: "mansoura",
    name: "المنصورة",
    latitude: 31.0409,
    longitude: 31.3785,
    timeZone: "Africa/Cairo",
  },
  {
    id: "tanta",
    name: "طنطا",
    latitude: 30.7885,
    longitude: 31.0019,
    timeZone: "Africa/Cairo",
  },
  {
    id: "zagazig",
    name: "الزقازيق",
    latitude: 30.5877,
    longitude: 31.502,
    timeZone: "Africa/Cairo",
  },
  {
    id: "ismailia",
    name: "الإسماعيلية",
    latitude: 30.6043,
    longitude: 32.2715,
    timeZone: "Africa/Cairo",
  },
  {
    id: "suez",
    name: "السويس",
    latitude: 29.9668,
    longitude: 32.5498,
    timeZone: "Africa/Cairo",
  },
  {
    id: "banha",
    name: "بنها",
    latitude: 30.4647,
    longitude: 31.1848,
    timeZone: "Africa/Cairo",
  },
  {
    id: "kafrelsheikh",
    name: "كفر الشيخ",
    latitude: 31.1107,
    longitude: 30.9388,
    timeZone: "Africa/Cairo",
  },
  {
    id: "damanhour",
    name: "دمنهور",
    latitude: 31.0341,
    longitude: 30.4682,
    timeZone: "Africa/Cairo",
  },
  {
    id: "fayoum",
    name: "الفيوم",
    latitude: 29.3084,
    longitude: 30.8428,
    timeZone: "Africa/Cairo",
  },
  {
    id: "benisuef",
    name: "بني سويف",
    latitude: 29.0661,
    longitude: 31.0994,
    timeZone: "Africa/Cairo",
  },
  {
    id: "minya",
    name: "المنيا",
    latitude: 28.1099,
    longitude: 30.7503,
    timeZone: "Africa/Cairo",
  },
  {
    id: "asyut",
    name: "أسيوط",
    latitude: 27.1809,
    longitude: 31.1837,
    timeZone: "Africa/Cairo",
  },
  {
    id: "sohag",
    name: "سوهاج",
    latitude: 26.5591,
    longitude: 31.6957,
    timeZone: "Africa/Cairo",
  },
  {
    id: "qena",
    name: "قنا",
    latitude: 26.1551,
    longitude: 32.716,
    timeZone: "Africa/Cairo",
  },
  {
    id: "luxor",
    name: "الأقصر",
    latitude: 25.6872,
    longitude: 32.6396,
    timeZone: "Africa/Cairo",
  },
  {
    id: "aswan",
    name: "أسوان",
    latitude: 24.0889,
    longitude: 32.8998,
    timeZone: "Africa/Cairo",
  },
  {
    id: "hurghada",
    name: "الغردقة",
    latitude: 27.2579,
    longitude: 33.8116,
    timeZone: "Africa/Cairo",
  },
  {
    id: "sharm",
    name: "شرم الشيخ",
    latitude: 27.9158,
    longitude: 34.3299,
    timeZone: "Africa/Cairo",
  },
  {
    id: "matrouh",
    name: "مرسى مطروح",
    latitude: 31.3543,
    longitude: 27.2373,
    timeZone: "Africa/Cairo",
  },
  {
    id: "arish",
    name: "العريش",
    latitude: 31.1316,
    longitude: 33.7984,
    timeZone: "Africa/Cairo",
  },
];

export const DEFAULT_CITY = CITIES[0];

export const findCity = (id: string | null | undefined) =>
  CITIES.find((c) => c.id === id) ?? DEFAULT_CITY;
