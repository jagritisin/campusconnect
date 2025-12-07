import express from "express";

const router = express.Router();

/**
 * Simple rule-based AI-like replies for CampusConnect
 * You can later replace this with real OpenAI integration.
 */

router.post("/query", async (req, res) => {
  try {
    const { message } = req.body;
    const userMsg = (message || "").toLowerCase();

    let reply = "I'm your CampusConnect assistant. Please ask about events, registration, or how to use the portal.";

    if (userMsg.includes("event") && userMsg.includes("upcoming")) {
      reply =
        "To view upcoming events, go to the home page after login. All events created by admin are listed there with date, time, venue, and category.";
    } else if (userMsg.includes("register")) {
      reply =
        "To register for an event, login as a student, open the event details page and click the 'Register' button. Your registration will be stored in the system.";
    } else if (userMsg.includes("login") || userMsg.includes("signup")) {
      reply =
        "If you are a new user, go to the Signup page, choose your role (Student/Admin), and create an account. Then use the Login page to access your dashboard.";
    } else if (userMsg.includes("admin")) {
      reply =
        "Admin users can create, edit, and delete events. After logging in as admin, use the 'Create Event' option in the navbar to add new events.";
    } else if (userMsg.includes("project") || userMsg.includes("technology")) {
      reply =
        "CampusConnect is built using the MERN stack: MongoDB, Express.js, React.js, and Node.js. It is a full-stack web application for college event management.";
    } else if (userMsg.includes("college") || userMsg.includes("rrimt")) {
      reply =
        "This system is designed for RRIMT-type college environments to manage seminars, workshops, cultural events, and technical fests in a centralized manner.";
    }

    return res.json({ reply });
  } catch (err) {
    console.error("AI route error:", err);
    return res.status(500).json({ reply: "Sorry, I could not process your query right now." });
  }
});

export default router;
