const sequelize = require("./src/config/database")

async function testConnection(){
    try{
        await sequelize.authenticate()

        console.log("Connected to PostgreSQL succesfully")
    } catch (error){
        console.error("Unable to connect to PostgreSQL:", error.message)
    } finally {
        await sequelize.close()
    }
}

testConnection()