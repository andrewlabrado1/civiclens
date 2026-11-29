const User = require("./User")
const Issue = require("./Issue")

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

module.exports = { User, Issue }