import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AppHeader from "./app-header";

const ScreenLayout = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    //  items-center justify-center
    <SafeAreaView
      style={{ flex: 1 }}
      className={`bg-ground px-md gap-lg ${className || ""}`}
    >
      <AppHeader />
      <ScrollView style={{ flex: 1 }}>{children}</ScrollView>
      {/* <StatusBar style="dark" /> */}
    </SafeAreaView>
  );
};

export default ScreenLayout;
