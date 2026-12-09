const express = require("express")
const { getAllIssues, getIssueById, createIssue, updateIssue, deleteIssue } = require("../controllers/issue.controller")
const { toggleIssueVote, getMyVotes } = require("../controllers/vote.controller")

const router = express.Router()
const requireAuth = require("../middlewares/auth.middleware")

//anyone can view issues
router.get("/", getAllIssues)
router.get("/votes/me", requireAuth, getMyVotes)
router.get("/:id", getIssueById)
//only authenticated users can create issues
router.post("/", requireAuth, createIssue)
//only authenticated users can attempt updates
router.put("/:id", requireAuth, updateIssue)
//authenticate before deleting
router.delete("/:id",requireAuth, deleteIssue)
// Protected voting route
router.post("/:id/vote", requireAuth, toggleIssueVote)
module.exports = router