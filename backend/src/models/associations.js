const User = require("./User")
const Issue = require("./Issue")
const IssueVote = require("./IssueVote")

// one user can create many issues
User.hasMany(Issue, {
    foreignKey: "userId",
    onDelete: "SET NULL"
})

//each issue belongs to one user
Issue.belongsTo(User, {
    foreignKey: "userId",
    onDelete: "SET NULL"
})

//A user can cast many votes
User.hasMany(IssueVote, {
    foreignKey: "userId",
    onDelete: "CASCADE"
})

//Each vote belongs to one user
IssueVote.belongsTo(User, {
    foreignKey: "userId",
    onDelete: "CASCADE"
})

//Each vote belons to one issue
IssueVote.belongsTo(Issue, {
    foreignKey: "IssueId",
    onDelete: "CASCADE"
})

module.exports = { User, Issue, IssueVote }