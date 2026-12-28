import SectionHeader from "@/components/common/section-header";
import ScreenLayout from "@/components/layout/screen-layout";
import BasicTile from "@/components/screens/home/basic-tile";
import DailyWirdCard from "@/components/screens/home/daily-wird-card";
import PcikCard from "@/components/screens/home/pick-card";
import { useColorVar } from "@/hooks/use-color-var";
import { Href } from "expo-router";
import {
  Bookmark,
  BookOpen,
  BookText,
  CheckCircle2,
  Clock,
  Compass,
  Heart,
  Settings,
} from "lucide-react-native";
import { Text, View } from "react-native";

export const BASICS = [
  {
    id: "quran",
    name: "القرآن",
    icon: BookOpen,
  },
  {
    id: "hadith",
    name: "الحديث",
    icon: BookText,
  },
  {
    id: "prayer-times",
    name: "المواقيت",
    icon: Clock,
  },
  {
    id: "qibla",
    name: "القبلة",
    icon: Compass,
  },
  {
    id: "adhkar",
    name: "الأذكار",
    icon: Bookmark,
  },
  {
    id: "favorites",
    name: "المفضلة",
    icon: Heart,
  },
  {
    id: "settings",
    name: "الإعدادات",
    icon: Settings,
  },
];

export default function Index() {
  const chipInk = useColorVar("--color-prayer-button-ink");
  const today = new Date();
  const hijriDate = today.toLocaleDateString("ar-EG-u-ca-islamic-umalqura", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const arabicDate = today.toLocaleDateString("ar-EG", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <ScreenLayout>
      <View className="gap-md">
        <View className="gap-sm">
          <Text className="text-page-title font-bold text-ink font-ui">
            السلام عليكم, مؤمن
          </Text>

          <Text className="text-meta text-ink-muted font-ui">
            {hijriDate} - {arabicDate}
          </Text>
        </View>

        <View className="bg-prayer-card rounded-sheet p-lg gap-xl">
          <View className="flex justify-between items-center flex-row">
            <Text className="text-body-sm text-prayer-ink-muted font-ui">
              الصلاة القادمة
            </Text>

            <View className="bg-prayer-chip rounded-pill px-md py-xs flex flex-row gap-xs items-center">
              <CheckCircle2 color={chipInk} size={12} />
              <Text className="text-meta text-prayer-button-ink font-ui ">
                6 أيام ورا بعض
              </Text>
            </View>
          </View>

          <View className="flex justify-between items-center flex-row">
            <Text className="text-section-title text-prayer-ink font-ui font-bold">
              المغرب
            </Text>

            <Text className="text-section-title text-prayer-ink font-ui font-bold">
              4:48
            </Text>
          </View>

          <View className="flex justify-between items-center flex-row">
            <Text className="text-body-sm text-prayer-ink-muted font-ui">
              بعد ٥٨ دقيقة
            </Text>

            <Text className="text-button text-prayer-button-ink font-ui bg-prayer-button rounded-pill px-md py-xs">
              صليت العصر
            </Text>
          </View>
        </View>

        <View className="gap-md">
          <SectionHeader title="وردة النهاردة" subtitle="1 من 9" />
          <DailyWirdCard />
        </View>

        <View className="gap-md">
          <SectionHeader title="اختياراتي" subtitle="الكل" href="#" />
          <PcikCard />
          <PcikCard />
        </View>

        <View className="gap-md">
          <SectionHeader title="الأساسيات" />
          <View className="flex-row flex-wrap gap-sm">
            {BASICS.map((item) => (
              <View key={item.id} className="flex-1 basis-[48%]">
                <BasicTile
                  tile={item.name}
                  Icon={item.icon}
                  href={`/${item.id}` as Href}
                />
              </View>
            ))}
          </View>
        </View>
      </View>
    </ScreenLayout>
  );
}
