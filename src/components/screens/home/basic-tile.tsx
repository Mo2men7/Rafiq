import { useColorVar } from "@/hooks/use-color-var";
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
  const emerald = useColorVar("--color-emerald");

  return (
    <Link href={href} asChild>
      <Pressable className="flex flex-row justify-between items-center bg-surface border border-mist rounded-sheet p-lg">
        <Text className="text-card-title text-ink-muted font-ui">{tile}</Text>

        <View className="bg-mist rounded-full p-sm">
          <Icon size={20} color={emerald} />
        </View>
      </Pressable>
    </Link>
  );
};

export default BasicTile;
