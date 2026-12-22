import dotenv, { config } from "dotenv";
dotenv.config();
import app from "./app";
console.log("PORT:", process.env.PORT);

console.log("PORT:", process.env.MONGO_URL);

import mongoose from "mongoose";

mongoose
  .connect(process.env.MONGO_URL as string, {})
  .then((data) => {
    console.log("MongoDB connection succeed");
    const PORT = process.env.PORT ?? 3009;

    app.listen(PORT, function () {
      console.log("DONE");
    });
  })
  .catch((err) => console.log("ERROR on connection MongoDB", err));
