import express from "express";

import apiRouter from "./routes/index.js";
import { errorHandler } from "./middleware/error.middleware.js";
import { notFoundHandler } from "./middleware/not-found.middleware.js";

const app = express();
app.use(express.json());

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

app.use("/api", apiRouter);

app.use(notFoundHandler);
app.use(errorHandler);
