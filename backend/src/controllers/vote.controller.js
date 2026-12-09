
const sequelize = require("../config/database");
const Issue = require("../models/Issue");
const IssueVote = require("../models/IssueVote");

//Add or remove a user vote
async function toggleIssueVote(req, res) {
    //Get issue ID from URL
    const issueId = Number(req.params.id);

    //Get user ID from verified JWT
    const userId = req.user?.id;

    //Validate issue ID
    if (!Number.isSafeInteger(issueId) || issueId <= 0) {
        return res.status(400).json({
            message: "Invalid issue ID",
        });
    }

    //Validate authenticated user
    if (!Number.isSafeInteger(userId) || userId <= 0) {
        return res.status(401).json({
            message: "Invalid authenticated user",
        });
    }

    try {
        // Keep voting changes together
        const result = await sequelize.transaction(
            async (transaction) => {

                // Find and lock the issue while voting
                const issue = await Issue.findByPk(issueId, {
                    transaction,
                    lock: transaction.LOCK.UPDATE,
                });

                if (!issue) {
                    return null;
                }

                //Check whether user already voted
                const existingVote = await IssueVote.findOne({
                    where: {
                        userId,
                        issueId,
                    },
                    transaction,
                });

                let voted;

                if (existingVote) {
                    //Remove an existing vote
                    await existingVote.destroy({ transaction });
                    voted = false;

                } else {
                    // Create a new vote
                    await IssueVote.create(
                        {
                            userId,
                            issueId,
                        },
                        { transaction }
                    );

                    voted = true;
                }

                // Count the actual vote 
                const votes = await IssueVote.count({
                    where: { issueId },
                    transaction,
                });

                //Save the updated total on the issue
                await issue.update(
                    { votes },
                    { transaction }
                );

                //Return updated voting info
                return {
                    issueId,
                    votes,
                    voted,
                };
            }
        );

        //Handle missing issues
        if (!result) {
            return res.status(404).json({
                message: "Issue not found",
            });
        }

        return res.status(200).json(result);

    } catch (error) {
        console.error("Error toggling issue vote:", error);

        return res.status(500).json({
            message: "Server error updating vote",
        });
    }
}

//Get issues voted on by the logged in user
async function getMyVotes(req,res){
    try{
        // Find votes belonging to user
        const myVotes = await IssueVote.findAll({
            where: {
                userId: req.user.id,
            },
            attributes: ["issueId"]
        })
        // Return the issue ids
        const issueIds = myVotes.map(
            (vote) => vote.issueId
        )
        return res.status(200).json({
            issueIds,
        })
    } catch (error) {
        console.error("Error retrieving votes:", error)

        return res.status(500).json({
            message: "Server error retrieving votes",
        })
    }
}

module.exports = { toggleIssueVote, getMyVotes };
