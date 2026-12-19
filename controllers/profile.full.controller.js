const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");
const ApiResponse = require("../utils/ApiResponse");

const User = require("../models/user.model");
const Profile = require("../models/profile.model");
const Link = require("../models/link.models");
const UserSkill = require("../models/userSkill.model");
const Evidence = require("../models/evidence.model");
const EvidenceSkill = require("../models/evidenceSkill.model");
const Achievement = require("../models/achievement.model");
const Education = require("../models/education.model");

const getFullProfile = asyncHandler(async (req, res) => {
    const userId = req.user.id;

    // Get user
    const user = await User.findById(userId);

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    // Get profile
    const profile = await Profile.findOne({
        userId
    });

    // Get links
    let links = [];

    if (profile) {
        links = await Link.find({
            profileId: profile._id
        });
    }

    // Get user skills with skill details
    const userSkills = await UserSkill.find({
        userId
    }).populate("skillId");

    // Transform user skills
    const skills = userSkills.map((userSkill) => ({
        skill: userSkill.skillId,
        proficiency: userSkill.level
    }));

    // Get evidence
    const evidence = await Evidence.find({
        userId
    });

    // Get evidence with linked skills
    const evidenceWithSkills = [];

    for (const item of evidence) {
        const evidenceSkills = await EvidenceSkill.find({
            evidenceId: item._id
        }).populate("skillId");

        // Extract only actual skill objects
        const linkedSkills = evidenceSkills.map(
            (evidenceSkill) => evidenceSkill.skillId
        );

        evidenceWithSkills.push({
            ...item.toObject(),
            skills: linkedSkills
        });
    }

    // Get achievements with evidence
    const achievements = await Achievement.find({
        userId
    }).populate(
        "evidenceId",
        "type title description url date"
    );

    // Get education
    const education = await Education.find({
        userId
    });

    // Final response
    return res.status(200).json(
        new ApiResponse(
            200,
            {
                user,
                profile,
                links,
                skills,
                evidence: evidenceWithSkills,
                achievements,
                education
            },
            "Full profile retrieved successfully"
        )
    );
});

module.exports = {
    getFullProfile
};