import User from "../models/User.js";
import Category from "../models/Category.js";
import Setting from "../models/Setting.js";
import Role from "../models/Role.js";
import Project from "../models/Project.js";
import Resource from "../models/Resource.js";
import ActivityLog from "../models/ActivityLog.js";
import bcrypt from "bcryptjs";

export const seedDatabase = async () => {
  try {
    // 1. Seed Super Admin User
    let admin = await User.findOne({ email: "admin@shikshasource.com" });
    if (!admin) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash("Admin@12345", salt);
      admin = await User.create({
        firstName: "System",
        lastName: "Admin",
        name: "System Admin",
        email: "admin@shikshasource.com",
        password: hashedPassword,
        role: "admin",
        status: "active",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
        permissions: ["all"],
      });
      console.log("🌱 Super Admin User Seeded: admin@shikshasource.com / Admin@12345 ✅");
    }

    // 2. Seed Default Roles & Permission Matrix
    const rolesCount = await Role.countDocuments();
    if (rolesCount === 0) {
      await Role.insertMany([
        {
          name: "admin",
          description: "Full system administration & configuration access",
          permissions: [
            "users.view", "users.create", "users.edit", "users.delete",
            "projects.view", "projects.create", "projects.edit", "projects.publish", "projects.delete",
            "resources.view", "resources.create", "resources.edit", "resources.delete",
            "posts.view", "posts.moderate", "posts.delete",
            "analytics.view", "settings.view", "settings.edit", "admins.manage"
          ],
          isSystem: true,
        },
        {
          name: "editor",
          description: "Content management: projects, resources, and categories",
          permissions: [
            "projects.view", "projects.create", "projects.edit", "projects.publish",
            "resources.view", "resources.create", "resources.edit",
            "posts.view", "posts.moderate", "analytics.view"
          ],
          isSystem: true,
        },
        {
          name: "moderator",
          description: "Community moderation, reports, and comments management",
          permissions: [
            "posts.view", "posts.moderate", "posts.delete", "users.view"
          ],
          isSystem: true,
        },
        {
          name: "user",
          description: "Standard student / developer member platform account",
          permissions: ["profile.edit"],
          isSystem: true,
        },
      ]);
      console.log("🌱 Default Roles & Permission Matrix Seeded ✅");
    }

    // 3. Seed Default Platform Settings
    const settingsCount = await Setting.countDocuments();
    if (settingsCount === 0) {
      await Setting.create({
        key: "platform_config",
        value: {
          general: {
            platformName: "ShikshaSource",
            logoUrl: "/Images/dark.png",
            contactEmail: "support@shikshasource.com",
            contactPhone: "+91 94823 84644",
            description: "Production-grade educational project repository and learning platform.",
          },
          platform: {
            registrationEnabled: true,
            commentsEnabled: true,
            maintenanceMode: false,
            autoApprovePosts: true,
          },
          security: {
            sessionTimeoutMinutes: 60,
            maxLoginAttempts: 5,
            passwordMinLength: 8,
          },
          notifications: {
            emailAlertsEnabled: true,
            adminAlertEmail: "admin@shikshasource.com",
          },
        },
      });
      console.log("🌱 Default Platform Settings Seeded ✅");
    }

    // 4. Seed Default Categories if empty
    const categoryCount = await Category.countDocuments();
    if (categoryCount === 0) {
      await Category.insertMany([
        {
          name: "Web Development",
          slug: "web-development",
          description: "Frontend, Backend, and Full-Stack web applications",
          icon: "code",
          displayOrder: 1,
          topics: ["React", "Node.js", "Next.js", "Vue", "Tailwind CSS"],
        },
        {
          name: "Artificial Intelligence",
          slug: "artificial-intelligence",
          description: "Machine Learning, Deep Learning, NLP, and Computer Vision",
          icon: "cpu",
          displayOrder: 2,
          topics: ["Python", "TensorFlow", "PyTorch", "Scikit-Learn", "OpenCV"],
        },
        {
          name: "Mobile App Development",
          slug: "mobile-development",
          description: "Android, iOS, React Native, and Flutter projects",
          icon: "smartphone",
          displayOrder: 3,
          topics: ["React Native", "Flutter", "Android Studio", "Swift", "Kotlin"],
        },
        {
          name: "Cybersecurity & Networking",
          slug: "cybersecurity",
          description: "Ethical Hacking, Network Security, Cryptography, and Penetration Testing",
          icon: "shield",
          displayOrder: 4,
          topics: ["Penetration Testing", "Cryptography", "Network Security", "Wireshark"],
        },
        {
          name: "Data Science & Big Data",
          slug: "data-science",
          description: "Data Visualization, Predictive Modeling, and Big Data Analytics",
          icon: "database",
          displayOrder: 5,
          topics: ["Data Analytics", "Pandas", "PowerBI", "SQL", "Spark"],
        },
      ]);
      console.log("🌱 Default Categories Seeded ✅");
    }

    // 5. Seed Sample Projects if empty
    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      await Project.insertMany([
        {
          name: "AI-Powered Smart Health Diagnostics Platform",
          slug: "ai-smart-health-diagnostics",
          description: "An IEEE compliant medical imaging diagnostic platform built with React, Python, and PyTorch.",
          technology: "React, Python, PyTorch, FastAPI",
          domain: "Artificial Intelligence",
          degreeLevel: "B.Tech / BE",
          price: 1499,
          status: "published",
          featured: true,
          category: "Artificial Intelligence",
          tags: ["AI", "Healthcare", "Deep Learning"],
          views: 342,
          images: ["https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800"],
        },
        {
          name: "Blockchain Secured Academic Credential Verifier",
          slug: "blockchain-credential-verifier",
          description: "Decentralized application for issuing and verifying university degrees on Ethereum smart contracts.",
          technology: "Solidity, Web3.js, React, Node.js",
          domain: "Blockchain",
          degreeLevel: "M.Tech / ME",
          price: 1999,
          status: "published",
          featured: true,
          category: "Web Development",
          tags: ["Blockchain", "Ethereum", "Smart Contracts"],
          views: 218,
          images: ["https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800"],
        },
        {
          name: "Cross-Platform E-Commerce Mobile App",
          slug: "ecommerce-mobile-app",
          description: "Feature-rich mobile application with Stripe payment gateway, real-time tracking, and push notifications.",
          technology: "Flutter, Firebase, Node.js",
          domain: "Mobile Development",
          degreeLevel: "B.Tech / BCA",
          price: 1299,
          status: "published",
          featured: false,
          category: "Mobile App Development",
          tags: ["Flutter", "E-Commerce", "Firebase"],
          views: 184,
          images: ["https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800"],
        },
      ]);
      console.log("🌱 Default Projects Seeded ✅");
    }

    // 6. Seed Sample Learning Resources if empty
    const resourceCount = await Resource.countDocuments();
    if (resourceCount === 0) {
      await Resource.insertMany([
        {
          title: "Complete Guide to IEEE Project Documentation & Formatting",
          slug: "ieee-project-documentation-guide",
          type: "doc",
          description: "Step-by-step guide for structuring final year project reports according to IEEE standards.",
          content: "Comprehensive guidelines covering Abstract, Introduction, System Architecture, Testing, and Conclusion.",
          category: "Web Development",
          status: "published",
          featured: true,
          views: 520,
          downloads: 145,
          thumbnail: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800",
        },
        {
          title: "Building Scalable RESTful APIs with Node.js & Express",
          slug: "building-scalable-apis-nodejs",
          type: "tutorial",
          description: "Learn how to build production-grade APIs with JWT authentication, rate limiting, and input validation.",
          content: "Tutorial code and best practices for Express controllers, middleware, and database indexing.",
          category: "Web Development",
          status: "published",
          featured: false,
          views: 310,
          downloads: 92,
          thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800",
        },
      ]);
      console.log("🌱 Default Resources Seeded ✅");
    }

    // 7. Initial Activity Log Entry
    const activityCount = await ActivityLog.countDocuments();
    if (activityCount === 0 && admin) {
      await ActivityLog.create({
        user: admin._id,
        userName: admin.name,
        userEmail: admin.email,
        userRole: admin.role,
        action: "System Initialized",
        module: "system",
        details: "Database successfully initialized and seeded with production baseline.",
        ipAddress: "127.0.0.1",
      });
    }

  } catch (error) {
    console.error("Error seeding database:", error);
  }
};
