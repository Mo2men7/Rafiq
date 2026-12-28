import { useColorVar } from "@/hooks/use-color-var";
import { PlaySquareIcon } from "lucide-react-native";
import { Text, View } from "react-native";

const PcikCard = () => {
  const emerald = useColorVar("--color-emerald");

  return (
    <View className="flex flex-row justify-between items-center bg-surface border border-mist rounded-sheet p-lg">
      <View>
        <Text className="text-kicker text-emerald font-ui">مناظرة</Text>
        <Text className="text-card-title text-ink font-ui-medium">
          لقيتلك مناظرة عن الإلحاد
        </Text>
        <Text className="text-body-sm text-ink-muted font-ui">
          اسم الشيخ - 12 دقائق
        </Text>
      </View>

      <PlaySquareIcon size={22} color={emerald} />
    </View>
  );
};

export default PcikCard;
