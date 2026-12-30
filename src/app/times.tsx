import ScreenLayout from "@/components/layout/screen-layout";
import { useColorVar } from "@/hooks/use-color-var";
import { fullDate } from "@/utils/full-date";
import { Bell, Clock } from "lucide-react-native";
import { useState } from "react";
import { Switch, Text, View } from "react-native";

export default function Times() {
  const [isEnabled, setIsEnabled] = useState(false);
  const emerald = useColorVar("--color-emerald");

  return (
    <ScreenLayout>
      <View className="gap-md">
        <View className="gap-sm">
          <Text className="text-page-title font-bold text-ink font-ui">
            المواقيت
          </Text>
          <Text className="text-meta text-ink-muted font-ui">{fullDate()}</Text>
          <Text className="text-meta text-ink-muted font-ui">
            بور سعيد - بتوقيت مصر
          </Text>
        </View>

        <View className="overflow-hidden rounded-2xl bg-surface">
          <View className="flex-row items-center justify-between py-3 px-4">
            <Text className="font-ui-medium text-ink">الفجر</Text>
            <Text className="font-ui-medium text-ink">5:04 ص</Text>
          </View>
          <View className="flex-row items-center justify-between py-3 px-4">
            <Text className="font-ui-medium text-ink">الظهر</Text>
            <Text className="font-ui-medium text-ink">11:54 ص</Text>
          </View>
        </View>

        <View className="gap-sm">
          <View className="overflow-hidden rounded-2xl bg-surface">
            <View className="flex-row items-center justify-between py-3 px-4">
              <View className="flex-row gap-sm items-center">
                <Bell size={14} color={emerald} strokeWidth={2} />
                <Text className="font-ui-medium text-ink">الأذان</Text>
              </View>
              <Switch
                value={isEnabled}
                onValueChange={setIsEnabled}
                // trackColor={{ false: "#767577", true: "#4ade80" }}
                // thumbColor={isEnabled ? "#ffffff" : "#f4f3f4"}
                // style={{ transform: [{ scaleX: 1 }, { scaleY: 1 }] }}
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
              <Text className="font-ui text-ink text-meta">10 دقائق</Text>
            </View>
          </View>
        </View>
      </View>
    </ScreenLayout>
  );
}
