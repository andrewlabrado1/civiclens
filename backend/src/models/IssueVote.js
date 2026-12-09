const { DataTypes } = require("sequelize")
const sequelize = require("../config/database")

// Track which user voted for an issue
const IssueVote = sequelize.define("IssueVote", {
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },

    issueId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    }
}, {
    // Prevent voting more than once on same issue
    indexes: [
        {
            unique: true,
            fields: ["userId", "issueId"],
        },
    ],
})

module.exports = IssueVote