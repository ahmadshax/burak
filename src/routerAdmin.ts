import express from "express";
const routerAdmin = express.Router();
import restaurantController from "./controllers/restourant.controller";
/* REASTAURANT */
routerAdmin.get("/", restaurantController.goHome);

routerAdmin
  .get("/login", restaurantController.getLogin)
  .post("/login/process", restaurantController.processLogin);

routerAdmin
  .get("/signup", restaurantController.getSignup)
  .post("/signup", restaurantController.processSignup);

/* PRODUCT */
/* USER */
export default routerAdmin;
