import express from "express";
const routerAdmin = express.Router();
import restaurantController from "./controllers/restourant.controller";

routerAdmin.get("/", restaurantController.goHome);

routerAdmin
  .get("/login", restaurantController.getLogin)
  .post("/login/process", restaurantController.processLogin);

routerAdmin.get("/signup", restaurantController.getSignup);

export default routerAdmin;
