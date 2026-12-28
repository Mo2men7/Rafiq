import { AmiriQuran_400Regular } from "@expo-google-fonts/amiri-quran";
import {
  IBMPlexSansArabic_400Regular,
  IBMPlexSansArabic_500Medium,
  IBMPlexSansArabic_600SemiBold,
  IBMPlexSansArabic_700Bold,
  useFonts,
} from "@expo-google-fonts/ibm-plex-sans-arabic";
import { Rakkas_400Regular } from "@expo-google-fonts/rakkas";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import "../../global.css";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [ready, err] = useFonts({
    AmiriQuran_400Regular,
    Rakkas_400Regular,
    IBMPlexSansArabic_400Regular,
    IBMPlexSansArabic_500Medium,
    IBMPlexSansArabic_600SemiBold,
    IBMPlexSansArabic_700Bold,
  });

  useEffect(() => {
    if (err) console.error("font loaded failed", err);
    if (ready || err) SplashScreen.hide();
  }, [ready, err]);

  if (!ready && !err) return null;

  return <Stack screenOptions={{ headerShown: false }} />;
}
