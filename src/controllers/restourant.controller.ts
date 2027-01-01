import { Request, Response } from "express";
import { T } from "../libs/types/common";
import MemberService from "../models/Member.service";
import { LoginInput, MemberInput } from "../libs/types/member";
import { MemberType } from "../libs/enums/member.enum";

const memberService = new MemberService();
const restaurantController: T = {};

restaurantController.goHome = (req: Request, res: Response) => {
  try {
    console.log("Go home");
    res.send(" homepage");
    /*send | json | redirect | end | render*/
  } catch (err) {
    console.log("error go home", err);
  }
};
restaurantController.getSignup = (req: Request, res: Response) => {
  try {
    res.send("Signup Page");
  } catch (err) {
    console.log("error go hone", err);
    res.send(err);
  }
};

restaurantController.getLogin = (req: Request, res: Response) => {
  try {
    res.send(" Login page");
  } catch (err) {
    console.log("error go loginpage", err);
  }
};

restaurantController.processSignup = async (req: Request, res: Response) => {
  try {
    console.log("processSignup ");
    console.log("body", req.body);

    const newMember: MemberInput = req.body;
    newMember.memberType = MemberType.RESTAURANT;

    const result = await memberService.processSignup(newMember);
    // TODO SESSIONS AUTHENTICATION
    res.send(result);
  } catch (err) {
    console.log("error processSignup", err);
    res.send(err);
  }
};

restaurantController.processLogin = async (req: Request, res: Response) => {
  try {
    console.log("processLogin ");
    const input: LoginInput = req.body;

    const result = await memberService.processLogin(input);
    // TODO SESSIONS AUTHENTICATION
    res.send(result);
  } catch (err) {
    console.log("error processLogin", err);
    res.send(err);
  }
};

export default restaurantController;
