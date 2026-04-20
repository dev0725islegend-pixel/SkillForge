import bcrypt from "bcryptjs";
import { OAuth2Client } from "google-auth-library";
import User from "../models/User.js";
import asyncHandler from "../utils/asyncHandler.js";
import { generateToken } from "../utils/token.js";
import { getMapValue, serializeUser } from "../utils/userFormatter.js";
import { skillCatalog } from "../config/skills.js";

const defaultSkillId = skillCatalog[0]?.id || "";

const buildStarterProgress = () => ({
  [defaultSkillId]: 0,
});

const normalizeUsername = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 18);

const buildUniqueUsername = async (rawName) => {
  const base = normalizeUsername(rawName) || `player${Math.floor(Math.random() * 10000)}`;
  let candidate = base;
  let suffix = 1;

  while (await User.exists({ username: candidate })) {
    candidate = `${base}${suffix}`;
    suffix += 1;
  }

  return candidate;
};

const ensureSkillState = (user) => {
  const selectedSkill = user.selectedSkill || defaultSkillId;
  const currentProgress = getMapValue(user.skillProgress, selectedSkill, user.currentTaskIndex || 0);

  user.selectedSkill = selectedSkill;
  user.currentTaskIndex = currentProgress;

  if (typeof user.skillProgress?.set === "function" && user.skillProgress.get(selectedSkill) === undefined) {
    user.skillProgress.set(selectedSkill, currentProgress);
  }

  if (typeof user.skillXp?.set === "function" && user.skillXp.get(selectedSkill) === undefined) {
    user.skillXp.set(selectedSkill, 0);
  }
};

export const signup = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    res.status(400);
    throw new Error("Username, email, and password are required");
  }

  const normalizedEmail = email.toLowerCase().trim();
  const trimmedUsername = username.trim();

  const existingUser = await User.findOne({
    $or: [{ email: normalizedEmail }, { username: trimmedUsername }],
  });

  if (existingUser) {
    res.status(409);
    throw new Error("A user with that email or username already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    username: trimmedUsername,
    email: normalizedEmail,
    password: hashedPassword,
    selectedSkill: defaultSkillId,
    currentTaskIndex: 0,
    skillProgress: buildStarterProgress(),
    skillXp: buildStarterProgress(),
  });

  ensureSkillState(user);

  res.status(201).json({
    message: "Account created successfully",
    token: generateToken(user._id),
    user: serializeUser(user),
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error("Email and password are required");
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() }).select("+password");

  if (!user || !user.password) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  const passwordMatches = await bcrypt.compare(password, user.password);

  if (!passwordMatches) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  ensureSkillState(user);

  res.json({
    message: "Logged in successfully",
    token: generateToken(user._id),
    user: serializeUser(user),
  });
});

export const googleAuth = asyncHandler(async (req, res) => {
  const { credential } = req.body;

  if (!credential) {
    res.status(400);
    throw new Error("Google credential is required");
  }

  if (!process.env.GOOGLE_CLIENT_ID) {
    res.status(500);
    throw new Error("Google OAuth is not configured on the server");
  }

  const oauthClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
  const ticket = await oauthClient.verifyIdToken({
    idToken: credential,
    audience: process.env.GOOGLE_CLIENT_ID,
  });
  const payload = ticket.getPayload();

  if (!payload?.email || !payload.email_verified) {
    res.status(401);
    throw new Error("Google account email could not be verified");
  }

  const normalizedEmail = payload.email.toLowerCase();
  let user = await User.findOne({ email: normalizedEmail }).select("+password");

  if (!user) {
    user = await User.create({
      username: await buildUniqueUsername(payload.name || normalizedEmail.split("@")[0]),
      email: normalizedEmail,
      googleId: payload.sub,
      avatarUrl: payload.picture || "",
      selectedSkill: defaultSkillId,
      currentTaskIndex: 0,
      skillProgress: buildStarterProgress(),
      skillXp: buildStarterProgress(),
    });
  } else {
    user.googleId = payload.sub;
    user.avatarUrl = payload.picture || user.avatarUrl;
    ensureSkillState(user);
    await user.save();
  }

  ensureSkillState(user);

  res.json({
    message: "Google sign-in successful",
    token: generateToken(user._id),
    user: serializeUser(user),
  });
});
