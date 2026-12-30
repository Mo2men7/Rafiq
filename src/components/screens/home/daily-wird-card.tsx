import { PlayCircle } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

const onListen = () => {
  console.log("Will listen soon");
};

const DailyWirdCard = () => {
  return (
    <View className="bg-surface border border-mist rounded-sheet p-lg gap-sm">
      <Text className="text-kicker text-emerald font-ui">درس</Text>
      <Text className="text-card-title text-ink font-ui-medium">
        الصبر مش انك متضايقش
      </Text>
      <View className="flex flex-row justify-between items-center">
        <Text className="text-body-sm text-ink-muted font-ui">
          اسم الشيخ - 3 دقائق
        </Text>
        <Pressable
          onPress={onListen}
          accessibilityLabel="Listen to the daily wird"
          accessibilityRole="button"
          className="bg-prayer-card rounded-xs px-md py-sm flex flex-row gap-xs items-center"
        >
          <PlayCircle size={12} />
          <Text className="font-ui text-button text-prayer-button-ink">
            استمع
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

export default DailyWirdCard;
