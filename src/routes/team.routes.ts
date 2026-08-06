import { Router } from "express";
import { getAllTeamMembers, getSingleTeamMember } from "../controller/admin/team.controller";
// ^ adjust this path to wherever your controller file actually lives —
//   e.g. "../controllers/admin/team.controller" if routes/ and controllers/ are siblings

export const teamRoutes = Router();

teamRoutes.route("/").get(getAllTeamMembers);
teamRoutes.route("/:id").get(getSingleTeamMember);