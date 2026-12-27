import { SafeAreaView } from "react-native-safe-area-context";
import AppHeader from "./app-header";

const ScreenLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    //  items-center justify-center
    <SafeAreaView className="flex-1 bg-ground px-3">
      <AppHeader />
      {children}
      {/* <StatusBar style="dark" /> */}
    </SafeAreaView>
  );
};

export default ScreenLayout;
