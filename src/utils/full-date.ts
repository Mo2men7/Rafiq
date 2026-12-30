export const fullDate = () => {
  const today = new Date();

  const hijriDate = today.toLocaleDateString("ar-EG-u-ca-islamic-umalqura", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const arabicDate = today.toLocaleDateString("ar-EG", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return `${hijriDate} - ${arabicDate}`;
};
