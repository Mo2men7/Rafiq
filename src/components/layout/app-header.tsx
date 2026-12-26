import { usePathname } from "expo-router";
import { Bell } from "lucide-react-native";
import { Image, Text, View } from "react-native";

const AppHeader = () => {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <View
      className={`w-full items-center justify-between bg-transparent py-4 ${isHome ? "flex-row-reverse" : "flex-row"}`}
    >
      <View className="flex-row-reverse items-center space-x-2 space-x-reverse">
        <Image
          source={require("../../../assets/images/splash-icon.png")}
          className="w-16 h-16"
        />
        <Text className="text-lg font-bold text-emerald font-logo">رفيق</Text>
      </View>

      <View>
        <View className="rounded-full p-3 bg-surface">
          {/* ink */}
          <Bell size={24} color="#f1eee6" strokeWidth={2} />
        </View>
      </View>
    </View>
  );
};

export default AppHeader;
