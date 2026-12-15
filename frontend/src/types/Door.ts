import type { AdventCalendar } from "./AdventCalendar";


export type Door = {
  id: number;
  adventCalendar: AdventCalendar;
  doorNumber: number;
  position: number;
  pictureUrl: string;
  createdAt: Date;
}
