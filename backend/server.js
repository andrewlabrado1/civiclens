const express = require("express")
const cors = require("cors")

const issueRoutes = require("./src/routes/issue.routes")

const app = express()
const PORT = 3000

app.use(express.json())
app.use(cors())

app.use("/issues", issueRoutes)

app.listen(PORT)

app.listen(PORT, () =>{
    console.log(`Server running on port ${PORT}`)
})