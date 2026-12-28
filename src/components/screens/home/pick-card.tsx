import { PlaySquareIcon } from "lucide-react-native";
import { Text, View } from "react-native";

const PcikCard = () => {
  return (
    <View className="flex flex-row justify-between items-center bg-surface border border-mist rounded-3xl p-4">
      <View>
        <Text className="text-sm text-emerald font-ui">مناظرة</Text>
        <Text className="text-2xl text-ink font-ui-medium">
          لقيتلك مناظرة عن الإلحاد
        </Text>
        <Text className="text-sm text-ink-muted font-ui">
          اسم الشيخ - 12 دقائق
        </Text>
      </View>

      <PlaySquareIcon size={22} color="#2a6e58" />
    </View>
  );
};

export default PcikCard;
