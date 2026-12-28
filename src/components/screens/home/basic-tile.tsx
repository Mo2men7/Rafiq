import { Href, Link } from "expo-router";
import { LucideIcon } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

const BasicTile = ({
  tile,
  Icon,
  href,
}: {
  tile: string;
  Icon: LucideIcon;
  href: Href;
}) => {
  return (
    <Link href={href} asChild>
      <Pressable className="flex flex-row justify-between items-center bg-surface border border-mist rounded-3xl p-4">
        <Text className="text-xl text-ink-muted font-ui">{tile}</Text>

        <View className="bg-mist rounded-full p-2">
          <Icon size={20} color="#2a6e58" />
        </View>
      </Pressable>
    </Link>
  );
};

export default BasicTile;
