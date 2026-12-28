import { useColorVar } from "@/hooks/use-color-var";
import { usePathname } from "expo-router";
import { ArrowRight, Bell } from "lucide-react-native";
import { Image, Text, View } from "react-native";

const AppHeader = () => {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const ink = useColorVar("--color-ink");

  return (
    <View
      className={`w-full items-center justify-between bg-transparent ${isHome ? "flex-row" : "flex-row-reverse"}`}
    >
      <View className="flex-row items-center space-x-sm space-x-reverse">
        <Image
          source={require("../../../assets/images/splash-icon.png")}
          className="size-14"
        />
        {isHome && (
          <Text className="text-page-title font-bold text-ink font-logo">
            رفيق
          </Text>
        )}
      </View>

      <View>
        <View className="rounded-full p-md bg-hairline">
          {/* ink */}
          {isHome ? (
            <Bell size={20} color={ink} strokeWidth={2} />
          ) : (
            <ArrowRight size={20} color={ink} strokeWidth={2} />
          )}
        </View>
      </View>
    </View>
  );
};

export default AppHeader;
