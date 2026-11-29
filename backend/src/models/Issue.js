const { DataTypes } = require("sequelize")
const sequelize = require("../config/database")

const Issue = sequelize.define("Issue", {
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },

    description: {
        type: DataTypes.TEXT,
        allowNull: false
    },

    category: {
        type: DataTypes.STRING,
        allowNull: false
    },

    status: {
        type: DataTypes.ENUM("Open","In Progress", "Resolved"),
        allowNull: false,
        defaultValue: "Open"
    },

    votes: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
    },

    userId:{
        type: DataTypes.INTEGER,
        allowNull: true
    }
})

module.exports = Issue