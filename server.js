const express = require("express");
const errorMiddleware = require("./middleware/error.middleware");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");
const ApiError = require("./utils/ApiError");
const userRoutes = require("./routes/user.routes");
const profileRoutes = require("./routes/profile.routes");
const linkRoutes = require("./routes/link.routes");
const skillRoutes = require("./routes/skill.routes");
const userSkillRoutes = require("./routes/userSkill.routes");
const evidenceRoutes = require("./routes/evidence.routes");
const evidenceSkillRoutes = require("./routes/evidenceSkill.routes");
const achievementRoutes = require("./routes/achievement.routes");
const educationRoutes = require("./routes/education.routes");
const profileFullRoutes = require("./routes/profileFull.routes");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const app = express();
app.use(cors({
    origin: "http://localhost:5173"
}));
app.use(express.json());
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/profile", profileRoutes);
app.use("/api/v1/links", linkRoutes);
app.use("/api/v1/skills", skillRoutes);
app.use("/api/v1/user-skills", userSkillRoutes);
app.use("/api/v1/evidence", evidenceRoutes);
app.use("/api/v1/evidence-skills", evidenceSkillRoutes);
app.use("/api/v1/achievements", achievementRoutes);
app.use("/api/v1/education", educationRoutes);
app.use("/api/v1/profile", profileFullRoutes);

app.use((req, res, next) => {
    next(new ApiError(404, "Route not found"));
});
app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
   .catch((error) => {
    console.log("MongoDB connection failed");
    console.log("Error name:", error.name);
    console.log("Error message:", error.message);

    if (error.reason?.servers) {
        for (const [server, details] of error.reason.servers) {
            console.log("\nServer:", server);
            console.log("Server error:", details.error?.message);
        }
    }
});