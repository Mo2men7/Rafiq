import ScreenLayout from "@/components/layout/screen-layout";
import PrayerRowView from "@/components/screens/times/PrayerRowView";
import { useColorVar } from "@/hooks/use-color-var";
import { useNow } from "@/hooks/use-now";
import { usePrayerTimes } from "@/hooks/use-prayer-times";
import { fullDate } from "@/utils/full-date";
import { locate, timeUntil } from "@/utils/prayer-times";
import { Bell, Clock } from "lucide-react-native";
import { useMemo, useState } from "react";
import { Switch, Text, View } from "react-native";

const AR_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
const toAr = (n: number | string) =>
  String(n).replace(/\d/g, (d) => AR_DIGITS[Number(d)]);

export default function TimesScreen() {
  const [isAdhanEnabled, setIsAdhanEnabled] = useState(true);
  const [minutesBefore, setMinutesBefore] = useState(10);

  const emerald = useColorVar("--color-emerald");
  const now = useNow();
  const { times, location, loading, permissionDenied, mode } = usePrayerTimes();
  const { current, next } = useMemo(
    () => (times ? locate(times.byKey, now) : { current: null, next: null }),
    [times?.byKey, now],
  );
  const remaining = next ? timeUntil(next.at, now) : null;

  return (
    <ScreenLayout>
      <View className="gap-md">
        <View className="gap-sm">
          <Text className="text-page-title font-bold text-ink font-ui">
            المواقيت
          </Text>
          <Text className="text-meta text-ink-muted font-ui">{fullDate()}</Text>
          <Text className="text-meta text-ink-muted font-ui">
            {/* بور سعيد - بتوقيت مصر */}
            {/* · {location.timeZone.replace("Africa/", "")} */}
            {location.label}
          </Text>
        </View>

        <View className="overflow-hidden rounded-2xl bg-surface">
          {loading || !times ? (
            <View className="items-center py-16">
              <Text className="text-sm text-ink font-ui">بجهّز المواقيت…</Text>
            </View>
          ) : (
            times.rows.map((row, index) => (
              <PrayerRowView
                key={row.key}
                row={row}
                timeZone={location.timeZone}
                isLast={index === times.rows.length - 1}
                isCurrent={current === row.key}
                remainingText={
                  next?.key === row.key && remaining
                    ? `فاضل ${toAr(
                        remaining.hours > 0
                          ? `${remaining.hours}:${String(remaining.minutes).padStart(2, "0")}`
                          : remaining.minutes,
                      )}`
                    : null
                }
              />
            ))
          )}
        </View>

        {permissionDenied ? (
          <View className="rounded-2xl bg-surface px-4 py-3">
            <Text className="text-sm text-ink font-ui">
              مفيش صلاحية موقع، فبنحسب على {location.label}. تقدر تغيّر المدينة
              من الإعدادات.
            </Text>
          </View>
        ) : null}

        <View className="gap-sm">
          <View className="overflow-hidden rounded-2xl bg-surface">
            <View className="flex-row items-center justify-between py-3 px-4">
              <View className="flex-row gap-sm items-center">
                <Bell size={14} color={emerald} strokeWidth={2} />
                <Text className="font-ui-medium text-ink">الأذان</Text>
              </View>
              <Switch
                value={isAdhanEnabled}
                onValueChange={setIsAdhanEnabled}
                trackColor={{ true: "#1E5B4A", false: "#D8D3C7" }}
                thumbColor="#F6F4EE"
              />
            </View>
          </View>

          <View className="overflow-hidden rounded-2xl bg-surface">
            <View className="flex-row items-center justify-between py-3 px-4">
              <View className="flex-row gap-sm items-center">
                <Clock size={14} color={emerald} strokeWidth={2} />
                <Text className="font-ui-medium text-ink">
                  التنبيه قبل الصلاة
                </Text>
              </View>
              <Text className="font-ui text-ink text-meta">
                {toAr(minutesBefore)} دقائق
              </Text>
            </View>
          </View>
        </View>
      </View>
    </ScreenLayout>
  );
}
