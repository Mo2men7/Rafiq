import { useColorVar } from "@/hooks/use-color-var";
import { usePathname, useRouter } from "expo-router";
import { Bell, ChevronRight } from "lucide-react-native";
import { Image, Pressable, Text, View } from "react-native";

const AppHeader = () => {
  const ink = useColorVar("--color-ink");
  const router = useRouter();
  const pathname = usePathname();
  const isHome = pathname === "/";

  const onBack = () => {
    router.back();
  };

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
        {isHome ? (
          <View className="rounded-full p-md bg-hairline">
            <Bell size={20} color={ink} strokeWidth={2} />
          </View>
        ) : (
          <Pressable
            onPress={onBack}
            accessibilityLabel="Go back"
            accessibilityRole="button"
          >
            <View className="rounded-full p-md bg-hairline">
              <ChevronRight size={20} color={ink} strokeWidth={2} />
            </View>
          </Pressable>
        )}
      </View>
    </View>
  );
};

export default AppHeader;
