import ScreenLayout from "@/components/layout/screen-layout";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <ScreenLayout>
      <View className="flex-1 items-center justify-center bg-ground">
        <Text className="text-xl font-bold text-emerald font-ui">
          السلام عليكم, مؤمن
        </Text>
      </View>
    </ScreenLayout>
  );
}
