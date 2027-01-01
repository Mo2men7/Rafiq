import { formatTime, PrayerRow } from "@/utils/prayer-times";
import { cn } from "cn";
import { Text, View } from "react-native";

type PrayerRowViewProps = {
  row: PrayerRow;
  isLast: boolean;
  isCurrent: boolean;
  remainingText: string | null;
  timeZone: string;
};

const PrayerRowView = ({
  row,
  timeZone,
  isLast,
  isCurrent,
  remainingText,
}: PrayerRowViewProps) => {
  const MAIN_ROWS = ["sunrise", "nextFajr"];
  const isMain = row.fard || MAIN_ROWS.includes(row.key);
  const sunriseNote = row.key === "sunrise" ? "ينتهي الفجر ، يبدأ الضحى" : null;
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowLabel =
    row.key === "nextFajr"
      ? `بكرة · ${new Intl.DateTimeFormat("ar-EG-u-ca-islamic-umalqura", {
          weekday: "long",
          day: "numeric",
          month: "long",
        }).format(new Date(tomorrow))} · ${new Intl.DateTimeFormat("ar-EG", {
          day: "numeric",
          month: "long",
        }).format(new Date(tomorrow))} `
      : null;

  return (
    <View
      className={[
        "flex-row items-center justify-between py-3 px-4",
        isCurrent ? "bg-emerald py-3" : "py-3",
        !isLast && !isCurrent ? "border-b border-mist/40" : "",
      ].join(" ")}
    >
      <View>
        <Text
          className={cn(
            isMain ? "font-ui-medium text-ink" : "font-ui text-ink",
          )}
        >
          {row.label}
        </Text>
        {sunriseNote ? (
          <Text className="mt-0.5 text-xs text-ink-muted">{sunriseNote}</Text>
        ) : null}
        {tomorrowLabel ? (
          <Text className="mt-0.5 text-xs text-ink-muted">{tomorrowLabel}</Text>
        ) : null}
      </View>

      {remainingText ? (
        <View className="rounded-full bg-black/20 px-2 py-0.5">
          <Text className="text-[10px] text-ink-muted">{remainingText}</Text>
        </View>
      ) : null}

      <Text className="font-ui-medium text-ink">
        {formatTime(row.at, timeZone)}
      </Text>
    </View>
  );
};

export default PrayerRowView;
