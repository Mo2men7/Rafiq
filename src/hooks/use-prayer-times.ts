import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Location from "expo-location";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { DEFAULT_CITY, findCity, type City } from "../utils/cities";
import {
  computeDay,
  dayKey,
  type DayTimes,
  type MethodKey,
} from "../utils/prayer-times";

export type LocationMode = "gps" | "manual";

export type ResolvedLocation = {
  latitude: number;
  longitude: number;
  label: string;
  timeZone: string;
  source: LocationMode;
};

const KEYS = {
  mode: "rafiq.prayer.mode",
  city: "rafiq.prayer.cityId",
  method: "rafiq.prayer.method",
};

export function usePrayerTimes() {
  const [mode, setModeState] = useState<LocationMode>("gps");
  const [city, setCityState] = useState<City>(DEFAULT_CITY);
  const [method, setMethodState] = useState<MethodKey>("egyptian");
  const [gps, setGps] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [denied, setDenied] = useState(false);
  const [loading, setLoading] = useState(true);
  const [dayStamp, setDayStamp] = useState(() => new Date().toDateString());

  const mounted = useRef(true);

  // 1) reading the preferences
  useEffect(() => {
    mounted.current = true;
    (async () => {
      try {
        const [savedMode, savedCity, savedMethod] = await Promise.all([
          AsyncStorage.getItem(KEYS.mode),
          AsyncStorage.getItem(KEYS.city),
          AsyncStorage.getItem(KEYS.method),
        ]);
        if (mounted.current) {
          if (savedMode === "manual" || savedMode === "gps")
            setModeState(savedMode);
          if (savedCity) setCityState(findCity(savedCity));
          if (savedMethod) setMethodState(savedMethod as MethodKey);
        }
      } finally {
        if (mounted.current) setLoading(false);
      }
    })();
    return () => {
      mounted.current = false;
    };
  }, []);

  // 2) location from the device if the mode is gps
  useEffect(() => {
    if (mode !== "gps") return;
    let cancelled = false;

    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          if (!cancelled) setDenied(true);
          return;
        }
        const pos = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
        if (!cancelled) {
          setDenied(false);
          setGps({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          });
        }
      } catch {
        if (!cancelled) setDenied(true);
      }
    })();
  }, [mode]);

  // 3) recalculate ASA the day change (without exitting the app)
  useEffect(() => {
    const now = new Date();
    const nextMidnight = new Date(now);
    nextMidnight.setHours(24, 0, 5, 0);
    const t = setTimeout(
      () => setDayStamp(new Date().toDateString()),
      nextMidnight.getTime() - now.getTime(),
    );
    return () => clearTimeout(t);
  }, [dayStamp]);

  const location: ResolvedLocation = useMemo(() => {
    if (mode === "gps" && gps) {
      return {
        ...gps,
        label: "موقعك الحالي",
        timeZone: city.timeZone,
        source: "gps",
      };
    }
    return {
      latitude: city.latitude,
      longitude: city.longitude,
      label: city.name,
      timeZone: city.timeZone,
      source: mode,
    };
  }, [mode, gps, city]);

  const times: DayTimes | null = useMemo(() => {
    void dayStamp;
    return computeDay(
      { latitude: location.latitude, longitude: location.longitude },
      new Date(),
      method,
    );
  }, [location.latitude, location.longitude, method, dayStamp]);

  const setMode = useCallback(async (next: LocationMode) => {
    setModeState(next);
    await AsyncStorage.setItem(KEYS.mode, next);
    if (next === "manual") setGps(null);
  }, []);

  const setCity = useCallback(async (next: City) => {
    setCityState(next);
    setModeState("manual");
    await Promise.all([
      AsyncStorage.setItem(KEYS.city, next.id),
      AsyncStorage.setItem(KEYS.mode, "manual"),
    ]);
  }, []);

  const setMethod = useCallback(async (next: MethodKey) => {
    setMethodState(next);
    await AsyncStorage.setItem(KEYS.method, next);
  }, []);

  const refresh = useCallback(() => setDayStamp(new Date().toDateString()), []);

  return {
    times,
    location,
    mode,
    city,
    method,
    loading,
    permissionDenied: denied && mode === "gps" && !gps,
    setMode,
    setCity,
    setMethod,
    refresh,
    cacheKey: times ? dayKey(location, new Date(), method) : null,
  };
}
