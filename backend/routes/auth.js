import express from "express";
import { v4 as uuidv4 } from "uuid";

const router = express.Router();

// In-memory user store (replace with MongoDB in production)
let users = [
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

router.post("/signup", (req, res) => {
  try {
    const { name, email, password, type, mobile, organizationId } = req.body;

    if (!name || !email || !password || !type) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const newUser = {
      id: uuidv4(),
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
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

router.post("/login", (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password required",
      });
    }

    const user = users.find(
      (u) => u.email === email && u.password === password,
    );

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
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
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

export default router;
