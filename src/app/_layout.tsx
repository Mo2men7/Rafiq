import { AmiriQuran_400Regular } from "@expo-google-fonts/amiri-quran";
import {
  Kufam_400Regular,
  Kufam_500Medium,
  Kufam_600SemiBold,
  Kufam_700Bold,
  useFonts,
} from "@expo-google-fonts/kufam";
import { Rakkas_400Regular } from "@expo-google-fonts/rakkas";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import "../../global.css";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded] = useFonts({
    Kufam_400Regular,
    Kufam_500Medium,
    Kufam_600SemiBold,
    Kufam_700Bold,
    AmiriQuran_400Regular,
    Rakkas_400Regular,
  });

  useEffect(() => {
    if (loaded) SplashScreen.hide();
  }, [loaded]);

  if (loaded) return null;

  return <Stack screenOptions={{ headerShown: false }} />;
}
