import "reflect-metadata";
import express from "express";
import { useExpressServer } from "routing-controllers";
import cors from "cors";

import { AppDataSource } from "./database/data-source";
import { UserController } from "./controllers/UserController";
import { AdventCalendarController } from "./controllers/AdventCalendarController";
  

const app = express();

const port = process.env.PORT || 3000;

// Enable CORS for requests from the frontend
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Initialize the database and start the server
AppDataSource.initialize()
  .then(() => {
    useExpressServer(app, {
      controllers: [
        UserController,
        AdventCalendarController
      ],
      routePrefix: "/api",
      defaultErrorHandler: true
    });

    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });

  })
  .catch(console.error);

export default app;