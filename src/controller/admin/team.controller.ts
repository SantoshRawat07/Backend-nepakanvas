import { Request, Response } from "express";
import asyncHandler from "../../utils/AsyncHandler";
import { Team } from "../../models/team.model";
import AppError from "../../utils/AppErr";
import sendResponse from "../../utils/AppRes";
import { uploadSingalCloudinary } from "../../utils/Multer";

export const createTeam = asyncHandler(async (req: Request, res: Response) => {
  const { name, title, description } = req.body;

  // Validate required fields
  if (!name || !title || !description) {
    throw new AppError(
      "Name, title and description are required",
      400
    );
  }

  // Validate image
  if (!req.file) {
    throw new AppError("Profile image is required", 400);
  }

  // Upload image to Cloudinary
 const uploadedImage = await uploadSingalCloudinary(
  req.file,
  "team"
);

  if (!uploadedImage?.secure_url) {
    throw new AppError("Image upload failed", 500);
  }

  const team = await Team.create({
    name,
    title,
    description,
    profileImage: uploadedImage.secure_url,
  });

  return sendResponse(
  res,
  201,
  "Team member created successfully",
  team
);
  });

  export const getAllTeamMembers = asyncHandler(
  async (_req: Request, res: Response) => {
    const teams = await Team.find().sort({ createdAt: -1 });

    return sendResponse(
      res,
      200,
      "Team members fetched successfully",
      teams
    );
  }
);

export const getSingleTeamMember = asyncHandler(
  async (req: Request, res: Response) => {
    const team = await Team.findById(req.params.id);

    if (!team) {
      throw new AppError("Team member not found", 404);
    }

    return sendResponse(
      res,
      200,
      "Team member fetched successfully",
      team
    );
  }
);

export const updateTeamMember = asyncHandler(
  async (req: Request, res: Response) => {
    const team = await Team.findById(req.params.id);

    if (!team) {
      throw new AppError("Team member not found", 404);
    }

    const { name, title, description } = req.body;

    team.name = name ?? team.name;
    team.title = title ?? team.title;
    team.description = description ?? team.description;

    if (req.file) {
      const uploadedImage = await uploadSingalCloudinary(
        req.file,
        "team"
      );

      team.profileImage = uploadedImage.secure_url;
    }

    await team.save();

    return sendResponse(
      res,
      200,
      "Team member updated successfully",
      team
    );
  }
);

export const deleteTeamMember = asyncHandler(
  async (req: Request, res: Response) => {
    const team = await Team.findById(req.params.id);

    if (!team) {
      throw new AppError("Team member not found", 404);
    }

    await team.deleteOne();

    return sendResponse(
      res,
      200,
      "Team member deleted successfully",
      null
    );
  }
);