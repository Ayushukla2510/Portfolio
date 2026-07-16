import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Admin from "../models/Admin";
import Profile from "../models/Profile";
import Experience from "../models/Experience";
import Project from "../models/Project";
import SkillCategory from "../models/SkillCategory";
import Achievement from "../models/Achievement";
import Education from "../models/Education";

// Manually load env variables from .env.local if not loaded (e.g. when running script standalone)
function loadEnv() {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (fs.existsSync(envPath)) {
    const envConfig = fs.readFileSync(envPath, "utf-8");
    envConfig.split("\n").forEach((line) => {
      const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
      if (match) {
        const key = match[1];
        let value = match[2] || "";
        if (value.startsWith('"') && value.endsWith('"')) {
          value = value.substring(1, value.length - 1);
        } else if (value.startsWith("'") && value.endsWith("'")) {
          value = value.substring(1, value.length - 1);
        }
        process.env[key] = value.trim();
      }
    });
  }
}

loadEnv();

const MONGODB_URI = process.env.MONGODB_URI;
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "ayushukla2510@gmail.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "ayush123";

if (!MONGODB_URI) {
  console.error("Error: MONGODB_URI is not defined in environment.");
  process.exit(1);
}

async function seed() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI!);
    console.log("Connected to MongoDB successfully.");

    // 1. Clear existing collections
    console.log("Clearing existing database collections...");
    await Admin.deleteMany({});
    await Profile.deleteMany({});
    await Experience.deleteMany({});
    await Project.deleteMany({});
    await SkillCategory.deleteMany({});
    await Achievement.deleteMany({});
    await Education.deleteMany({});
    console.log("Database cleared.");

    // 2. Create Admin Account
    console.log("Creating Admin account...");
    const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);
    const admin = await Admin.create({
      email: ADMIN_EMAIL,
      passwordHash: passwordHash,
    });
    console.log(`Admin user created: ${admin.email}`);

    // 3. Create Profile (Singleton)
    console.log("Creating Profile...");
    const profile = await Profile.create({
      name: "Ayush Shukla",
      role: "Software Development Engineer",
      tagline: "Building scalable, high-performance backends and reactive microservices.",
      summary: "Software Development Engineer with 1 year of experience at Cognizant, specializing in Java, Spring Boot, and reactive microservices. Built and deployed backend systems serving 100,000+ users with 99.9% uptime. Experienced in leveraging AI-assisted development tools to accelerate delivery while ensuring code quality and correctness. Solved 1000+ DSA problems with a LeetCode rating of 1871 (Top 5%) and Global Rank under 340 in contests.",
      email: "ayushukla2510@gmail.com",
      phone: "+91 8112725572",
      location: "Noida, Uttar Pradesh, India",
      socials: {
        linkedin: "https://linkedin.com/in/ayush-shukla-placeholder",
        github: "https://github.com/ayush-shukla-placeholder",
        leetcode: "https://leetcode.com/ayush-shukla-placeholder",
        gfg: "https://geeksforgeeks.org/user/ayush-shukla-placeholder",
        twitter: "https://twitter.com/ayush-shukla-placeholder",
      },
      profileImageUrl: "",
      resumeUrl: "",
      accentColor: "#3730A3", // Deep Indigo
      secondaryAccentColor: "#C2703D", // Warm Terracotta/Amber
    });
    console.log(`Profile created for: ${profile.name}`);

    // 4. Create Skills (Grouped by Category)
    console.log("Creating Skills...");
    const skillsData = [
      {
        category: "Backend Development",
        skills: ["Java", "Spring Boot", "Spring WebFlux", "Spring Security", "REST APIs", "JPA", "Hibernate", "Microservices"],
        order: 1,
      },
      {
        category: "Frontend Development",
        skills: ["React.js", "Redux", "JavaScript", "Tailwind CSS", "HTML", "CSS"],
        order: 2,
      },
      {
        category: "Database",
        skills: ["MySQL", "MongoDB", "Query Optimization"],
        order: 3,
      },
      {
        category: "Tools & Practices",
        skills: ["Git", "GitHub", "Docker", "Maven", "Postman", "GitHub Copilot"],
        order: 4,
      },
      {
        category: "Testing",
        skills: ["JUnit", "Mockito", "Postman API Testing"],
        order: 5,
      },
      {
        category: "CS Concepts",
        skills: ["OOP", "DSA", "System Design", "Async Architecture", "Multi-tiered Systems"],
        order: 6,
      },
    ];
    await SkillCategory.insertMany(skillsData);
    console.log("Skills seeded.");

    // 5. Create Experience
    console.log("Creating Experience...");
    const experienceData = [
      {
        company: "Cognizant",
        role: "Software Development Engineer",
        startDate: "July 2025",
        endDate: "Present",
        techTags: ["Java", "Spring Boot", "REST APIs", "React.js", "Microservices"],
        bullets: [
          "Designed reactive RESTful APIs using Spring WebFlux, reducing client integration time by 30% and API response times by 25% on high-traffic endpoints.",
          "Enhanced MS SQL and MongoDB performance through query optimization and indexing, supporting systems with 99.9% uptime.",
          "Built React.js interfaces simplifying workflows for 100,000+ users, using GitHub Copilot and AI code-review tools to speed up development while validating AI-generated code.",
          "Led sprint planning, task coordination, and junior developer mentoring across Agile delivery cycles.",
          "Contributed to microservices architecture decisions for scaling in high-traffic production environments."
        ],
        order: 1,
      },
    ];
    await Experience.insertMany(experienceData);
    console.log("Experience seeded.");

    // 6. Create Projects
    console.log("Creating Projects...");
    const projectsData = [
      {
        title: "Automobile Resale Platform",
        techTags: ["Java", "Spring Boot", "Spring WebFlux", "Microservices", "JPA", "MongoDB"],
        bullets: [
          "Built scalable microservices for a used-car marketplace serving 50,000+ users.",
          "Implemented Spring WebFlux reactive backend, boosting throughput by 40% via non-blocking I/O.",
          "Optimized listing/booking/inventory APIs, cutting response time by 25%.",
          "Integrated third-party verification and notification services with centralized error handling.",
          "Wrote JUnit/Mockito tests covering input validation and edge cases."
        ],
        githubUrl: "https://github.com/ayush-shukla-placeholder/automobile-resale",
        liveUrl: "",
        featured: true,
        order: 1,
      },
      {
        title: "Resume Builder",
        techTags: ["Spring Boot", "Spring Security", "MongoDB", "REST API Development"],
        bullets: [
          "Built secure backend APIs for resume creation, update, deletion, and template management with MongoDB.",
          "Integrated JWT authentication using Spring Security and email verification for registration/login.",
          "Enabled premium subscriptions via Razorpay payment gateway and Cloudinary for image storage.",
          "Developed resume image upload (Cloudinary) and email-as-attachment functionality for recruiters."
        ],
        githubUrl: "https://github.com/ayush-shukla-placeholder/resume-builder",
        liveUrl: "",
        featured: true,
        order: 2,
      },
      {
        title: "AI Email Reply Generator",
        techTags: ["Spring Boot", "Spring WebFlux", "Chrome Extension Development"],
        bullets: [
          "Built scalable async APIs using Spring WebFlux following distributed system design patterns.",
          "Integrated AI services via RESTful APIs for fast, efficient response generation.",
          "Developed a Chrome Extension (JavaScript) adding an 'AI Reply' button inside Gmail's inbox."
        ],
        githubUrl: "https://github.com/ayush-shukla-placeholder/ai-email-reply",
        liveUrl: "",
        featured: true,
        order: 3,
      },
    ];
    await Project.insertMany(projectsData);
    console.log("Projects seeded.");

    // 7. Create Achievements
    console.log("Creating Achievements...");
    const achievementsData = [
      { text: "Solved 1000+ DSA problems across LeetCode, CodeChef, and GeeksforGeeks.", order: 1 },
      { text: "Peak rating: 1618 (3★) on CodeChef, 1871 on LeetCode (Top 5%).", order: 2 },
      { text: "Global Rank 340, 631 in LeetCode Contests among 35,000+ participants.", order: 3 },
      { text: "Global Rank 120, 251, 338 in CodeChef Contests among 25,000+ participants.", order: 4 },
    ];
    await Achievement.insertMany(achievementsData);
    console.log("Achievements seeded.");

    // 8. Create Education
    console.log("Creating Education...");
    const educationData = [
      {
        institution: "JSS Academy of Technical Education",
        degree: "Bachelor of Technology",
        field: "Information Technology",
        cgpaOrGrade: "8.0 CGPA",
        location: "Noida, Uttar Pradesh",
        startDate: "November 2021",
        endDate: "May 2025",
        order: 1,
      },
    ];
    await Education.insertMany(educationData);
    console.log("Education seeded.");

    console.log("Database seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
}

seed();
