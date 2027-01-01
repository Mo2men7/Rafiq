import SectionHeader from "@/components/common/section-header";
import ScreenLayout from "@/components/layout/screen-layout";
import BasicTile from "@/components/screens/home/basic-tile";
import DailyWirdCard from "@/components/screens/home/daily-wird-card";
import PcikCard from "@/components/screens/home/pick-card";
import { useColorVar } from "@/hooks/use-color-var";
import { useNow } from "@/hooks/use-now";
import { usePrayerTimes } from "@/hooks/use-prayer-times";
import { fullDate } from "@/utils/full-date";
import {
  formatTime,
  locate,
  PRAYER_LABELS,
  timeUntil,
} from "@/utils/prayer-times";
import { Href } from "expo-router";
import {
  Bookmark,
  BookOpen,
  BookText,
  Clock,
  Compass,
  Heart,
  Settings,
} from "lucide-react-native";
import { useMemo } from "react";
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
    id: "times",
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

  const { times, location } = usePrayerTimes();
  const now = useNow();
  const { next } = useMemo(
    () => (times ? locate(times.byKey, now) : { next: null }),
    [times?.byKey, now],
  );
  const remaining = next ? timeUntil(next.at, now) : null;

  const AR_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  const toAr = (n: number | string) =>
    String(n).replace(/\d/g, (d) => AR_DIGITS[Number(d)]);

  return (
    <ScreenLayout>
      <View className="gap-md">
        <View className="gap-sm">
          <Text className="text-page-title font-bold text-ink font-ui">
            السلام عليكم, مؤمن
          </Text>

          <Text className="text-meta text-ink-muted font-ui">{fullDate()}</Text>
        </View>

        {next?.key && (
          <View className="bg-prayer-card rounded-sheet p-lg gap-lg">
            <View className="flex justify-between items-center flex-row">
              <Text className="text-body-sm text-prayer-ink-muted font-ui">
                الصلاة القادمة
              </Text>

              {/* <View className="bg-prayer-chip rounded-pill px-md py-xs flex flex-row gap-xs items-center">
                <CheckCircle2 color={chipInk} size={12} />
                <Text className="text-meta text-prayer-button-ink font-ui ">
                  6 أيام ورا بعض
                </Text>
              </View> */}
            </View>

            <View className="flex justify-between items-center flex-row">
              <Text className="text-page-title text-prayer-ink font-ui font-bold">
                {PRAYER_LABELS[next?.key]}
              </Text>

              {next?.at && (
                <Text className="text-page-title text-prayer-ink font-ui font-bold">
                  {formatTime(next?.at, location.timeZone)}
                </Text>
              )}
            </View>

            <View className="flex justify-between items-center flex-row">
              <Text className="text-body-sm text-prayer-ink-muted font-ui">
                {remaining
                  ? `فاضل ${toAr(
                      remaining.hours > 0
                        ? `${remaining.hours}:${String(remaining.minutes).padStart(2, "0")}`
                        : remaining.minutes,
                    )}`
                  : null}
              </Text>

              {/* <Text className="text-button text-prayer-button-ink font-ui bg-prayer-button rounded-pill px-md py-xs">
                صليت العصر
              </Text> */}
            </View>
          </View>
        )}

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
