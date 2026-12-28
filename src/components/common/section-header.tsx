import { Link } from "expo-router";
import { Text, View } from "react-native";

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
  href?: string;
};

const SectionHeader = ({ title, subtitle, href }: SectionHeaderProps) => {
  return (
    <View className="flex-row items-center justify-between">
      <Text className="text-lg font-ui-medium text-ink">{title}</Text>

      {subtitle &&
        (href ? (
          <Link
            href={href as any}
            className="text-md font-ui-medium text-ink-muted"
          >
            {subtitle}
          </Link>
        ) : (
          <Text className="text-md font-ui-medium text-ink-muted">
            {subtitle}
          </Text>
        ))}
    </View>
  );
};

export default SectionHeader;
