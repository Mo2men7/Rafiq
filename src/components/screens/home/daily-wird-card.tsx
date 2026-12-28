import { PlayCircle } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

const onListen = () => {
  console.log("Will listen soon");
};

const DailyWirdCard = () => {
  return (
    <View className="bg-surface border border-mist rounded-3xl p-4 gap-5">
      <Text className="text-sm text-emerald font-ui">درس</Text>
      <Text className="text-2xl text-ink font-ui-medium">
        الصبر مش انك متضايقش
      </Text>
      <View className="flex flex-row justify-between items-center">
        <Text className="text-sm text-ink-muted font-ui">
          اسم الشيخ - 3 دقائق
        </Text>
        <Pressable
          onPress={onListen}
          accessibilityLabel="Listen to the daily wird"
          accessibilityRole="button"
          className="bg-prayer-card rounded-lg px-3 py-2 flex flex-row gap-1 items-center"
        >
          <PlayCircle size={12} />
          <Text className="font-ui text-md text-prayer-button-ink">استمع</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default DailyWirdCard;
