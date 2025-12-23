import { RequestHandler } from "express";
import { AuthResponse, LoginRequest, SignupRequest } from "@shared/api";

interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  type: "student" | "organization";
  organizationId?: string;
  studentId?: string;
  mobile?: string;
}

// Simple in-memory user store (in production, use MongoDB)
const users: User[] = [
  {
    id: "user1",
    name: "Rajesh Kumar",
    email: "rajesh@college.edu",
    password: "password123",
    type: "student",
    organizationId: "ORG12345678",
    studentId: "STU2024001",
    mobile: "9876543210",
  },
  {
    id: "org1",
    name: "XYZ College Mess",
    email: "mess@college.edu",
    password: "password123",
    type: "organization",
    organizationId: "ORG12345678",
  },
];

export const handleSignup: RequestHandler = (req, res) => {
  const { name, email, password, type, mobile, organizationId } =
    req.body as SignupRequest;

  if (!name || !email || !password || !type) {
    res.status(400).json({
      success: false,
      message: "Missing required fields",
    } as AuthResponse);
    return;
  }

  const existingUser = users.find((u) => u.email === email);
  if (existingUser) {
    res.status(400).json({
      success: false,
      message: "User already exists",
    } as AuthResponse);
    return;
  }

  const newUser: User = {
    id: `user${Date.now()}`,
    name,
    email,
    password,
    type,
    mobile,
    organizationId,
  };

  if (type === "organization") {
    newUser.organizationId = `ORG${Date.now().toString().slice(-8)}`;
  } else if (type === "student") {
    newUser.studentId = `STU${Date.now().toString().slice(-8)}`;
  }

  users.push(newUser);

  res.status(201).json({
    success: true,
    message: "Signup successful",
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      type: newUser.type,
      organizationId: newUser.organizationId,
      studentId: newUser.studentId,
    },
  } as AuthResponse);
};

export const handleLogin: RequestHandler = (req, res) => {
  const { email, password } = req.body as LoginRequest;

  if (!email || !password) {
    res.status(400).json({
      success: false,
      message: "Email and password required",
    } as AuthResponse);
    return;
  }

  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    res.status(401).json({
      success: false,
      message: "Invalid credentials",
    } as AuthResponse);
    return;
  }

  res.json({
    success: true,
    message: "Login successful",
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      type: user.type,
      organizationId: user.organizationId,
      studentId: user.studentId,
    },
  } as AuthResponse);
};
