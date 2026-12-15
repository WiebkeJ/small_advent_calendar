import type { Door } from "./Door";

export type AdventCalendar = {
  id: number;
  title: string;
  description: string;
  doors: Door[];
  createdAt: Date;
  updatedAt: Date;
}

