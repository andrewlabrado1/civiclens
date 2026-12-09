const express = require("express")
const cors = require("cors")

require("./src/models/associations")

const issueRoutes = require("./src/routes/issue.routes")
const authRoutes = require("./src/routes/auth.routes")

const app = express()
const PORT = Number(process.env.PORT) || 3000

app.use(express.json())
app.use(cors())

app.use("/issues", issueRoutes)
app.use("/auth", authRoutes)



app.listen(PORT, () =>{
    console.log(`Server running on port ${PORT}`)
})