import { DataSource } from "typeorm";
import { User } from "../entities/user";
import { Door } from "src/entities/door";
import { AdventCalendar } from "src/entities/adventCalendar";

export const AppDataSource = new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL,
  entities: [
    User,
    AdventCalendar,
    Door
  ],
  synchronize: false,
});