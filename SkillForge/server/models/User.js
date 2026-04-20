import mongoose from "mongoose";
import { skillCatalog } from "../config/skills.js";

const defaultSkillId = skillCatalog[0]?.id || "";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 24,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
    },
    password: {
      type: String,
      minlength: 6,
      select: false,
    },
    googleId: {
      type: String,
      sparse: true,
    },
    avatarUrl: {
      type: String,
      default: "",
    },
    xp: {
      type: Number,
      default: 0,
      min: 0,
    },
    level: {
      type: Number,
      default: 1,
      min: 1,
    },
    credits: {
      type: Number,
      default: 0,
      min: 0,
    },
    acoins: {
      type: Number,
      default: 0,
      min: 0,
    },
    streak: {
      type: Number,
      default: 0,
      min: 0,
    },
    lastActiveDate: {
      type: Date,
      default: null,
    },
    selectedSkill: {
      type: String,
      default: defaultSkillId,
    },
    currentTaskIndex: {
      type: Number,
      default: 0,
      min: 0,
    },
    skillProgress: {
      type: Map,
      of: Number,
      default: {},
    },
    skillXp: {
      type: Map,
      of: Number,
      default: {},
    },
  },
  {
    timestamps: true,
  },
);

userSchema.index({ xp: -1 });
userSchema.index({ selectedSkill: 1 });

const User = mongoose.model("User", userSchema);

export default User;
