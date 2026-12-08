// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { CalendarProvider } from "./types";
import { getCalendarSeed } from "../../data/calendar-seed";

export const seedProvider: CalendarProvider = {
  source: "sample",
  credit: { name: "Sample data" },
  async fetchCatalogue() {
    return getCalendarSeed();
  },
};
