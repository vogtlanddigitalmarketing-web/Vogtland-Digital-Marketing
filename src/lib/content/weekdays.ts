export const WEEKDAYS = [
  "Montag",
  "Dienstag",
  "Mittwoch",
  "Donnerstag",
  "Freitag",
  "Samstag",
  "Sonntag",
] as const;

export type Weekday = (typeof WEEKDAYS)[number];

export type OpeningHoursDay =
  | { geschlossen: true }
  | { geschlossen: false; von: string; bis: string };

export type OpeningHours = Record<Weekday, OpeningHoursDay>;
