/**
 * Converts a date input to a standardized, ISO-compatible format
 * @param dateInput - The input date (string or Date object)
 * @returns Formatted date string in ISO format, or current date if input is invalid
 */
export function formatPostDate(dateInput?: string | Date): string {
  // If no date is provided, use current date
  if (!dateInput) {
    return new Date().toISOString();
  }

  // If input is already a Date object, convert to ISO string
  if (dateInput instanceof Date) {
    return dateInput.toISOString();
  }

  // If input is a string, try to parse it
  try {
    // Parse DD/MM/YYYY format
    const [day, month, year] = dateInput.split("/").map(Number);

    // Validate the parsed components
    if (day && month && year) {
      // Months in JS Date are 0-indexed, so subtract 1 from month
      const parsedDate = new Date(year, month - 1, day);

      // Check if the parsed date is valid
      if (!isNaN(parsedDate.getTime())) {
        return parsedDate.toISOString();
      }
    }
  } catch (error) {
    console.warn(`Invalid date format: ${dateInput}. Using current date.`);
  }

  // Fallback to current date if parsing fails
  return new Date().toISOString();
}

interface DateFormatOptions extends Intl.DateTimeFormatOptions {
  locale?: string;
}

export const formatCompactDate = (
  isoDateString: string | Date,
  options: DateFormatOptions = {},
): string => {
  try {
    const date = new Date(isoDateString);

    // Настройки по умолчанию с возможностью переопределения
    const defaultOptions: Intl.DateTimeFormatOptions = {
      day: "numeric",
      month: "short",
      year: "numeric",
    };

    // Мержим дефолтные и пользовательские опции
    const mergedOptions = { ...defaultOptions, ...options };

    // Локаль по умолчанию - русская, так как сайт русскоязычный
    const locale = options.locale || "ru-RU";

    return date.toLocaleDateString(locale, mergedOptions);
  } catch (error) {
    console.warn("Invalid date format", error);
    return typeof isoDateString === "string"
      ? isoDateString
      : String(isoDateString);
  }
};
