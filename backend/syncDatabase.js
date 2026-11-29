const sequelize = require("./src/config/database")

require("./src/models/associations")

async function syncDatabase(){
    try{
        await sequelize.authenticate()
        await sequelize.sync()
        console.log("Database tables synchronized successfully")
    } catch (error){
        console.error("Database setup failed:", error.message)
    } finally {
        await sequelize.close()
    }
}

syncDatabase()