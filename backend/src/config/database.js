const { Sequelize } = require("sequelize")
require("dotenv").config()

//shared sequelize settings
const options = {
    dialect: "postgres",
    logging: false,
}

const sequelize = process.env.DATABASE_URL
    ? new Sequelize(process.env.DATABASE_URL, options)

    :new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        ...options,
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
    }
)

module.exports = sequelize