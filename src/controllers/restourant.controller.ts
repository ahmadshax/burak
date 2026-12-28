import { Request, Response } from "express";
import { T } from "../libs/types/common";
import MemberService from "../models/member.service";

const restaurantController: T = {};

restaurantController.goHome = (req: Request, res: Response) => {
  try {
    console.log("Go home");
    res.send(" homepage");
    /*send | json | redirect | end | render*/
  } catch (err) {
    console.log("error go hone", err);
  }
};

restaurantController.getLogin = (req: Request, res: Response) => {
  try {
    res.send(" Login page");
  } catch (err) {
    console.log("error go loginpage", err);
  }
};

restaurantController.getSignup = (req: Request, res: Response) => {
  try {
    res.send("Signup Page");
  } catch (err) {
    console.log("error go hone", err);
  }
};

restaurantController.processLogin = (req: Request, res: Response) => {
  try {
    console.log("processLogin ");
    res.send("Done");
  } catch (err) {
    console.log("error processLogin", err);
  }
};

restaurantController.processSignup = (req: Request, res: Response) => {
  try {
    console.log("processSignup ");
    res.send("Done");
  } catch (err) {
    console.log("error processSignup", err);
  }
};

export default restaurantController;
