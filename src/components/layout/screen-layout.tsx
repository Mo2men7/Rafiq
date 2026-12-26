import { SafeAreaView } from "react-native-safe-area-context";
import AppHeader from "./app-header";

const ScreenLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-ground">
      <AppHeader />
      {children}
      {/* <StatusBar style="dark" /> */}
    </SafeAreaView>
  );
};

export default ScreenLayout;
