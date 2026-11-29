const Issue = require("../models/Issue")

//*controller that will give us all issues
async function getAllIssues(req, res){
    try{
        const foundIssues = await Issue.findAll()

        return res.status(200).json(foundIssues)
    } catch(error){
        console.error("Error retrieving issues:", error)

        return res.status(500).json({
            message: "Server error retrieving issues"
        })
    }
}

//*controller finding one issue
async function getIssueById(req, res){
    // read the id from the url
    const id = Number(req.params.id)

    //check if the issue id is a positive integer
    if(!Number.isInteger(id) || id <= 0){
        return res.status(400).json({
            message: "Invalid issue ID"
        })
    }

    try{
        const foundIssue = await Issue.findByPk(id)

        if(!foundIssue){
        return res.status(404).json({ 
            message: "Issue not found" 
            })
        }
        return res.status(200).json(foundIssue)
    } catch (error){
        console.error("Error retrieving issue:", error)

        return res.status(500).json({
            message: "Server error retrieving issue"
        })
    }
}

//*controller for creating community issues
async function createIssue(req,res){
    //extract the submitted data
    const { title, description, category } = req.body ?? {}
    //validate the required fields
        //* validating title
    if(typeof title !== "string" || !title.trim()){
        return res.status(400).json({
            message: "Title is required"
        })
    }
        //* validating description
    if(typeof description !== "string" || !description.trim()){
        return res.status(400).json({
            message: "Description is required"
        })
    }
    if(typeof category !== "string" || !category.trim()){
        return res.status(400).json({
            message: "Category is required"
        })
    }

    try{
        if (!Number.isInteger(req.user?.id)) {
            return res.status(401).json({
                message: "Invalid authenticated user"
            })
        }
        const newIssue = await Issue.create({
            title: title.trim(),
            description: description.trim(),
            category: category.trim(),
            userId: req.user.id
        })
        return res.status(201).json(newIssue)
    } catch(error){
        console.error("Error creating issue:", error)

        return res.status(500).json({
            message: "Server error creating issue"
        })
    }
}

//* controller for updating issues
async function updateIssue(req,res){
    // get and convert requested issue id
    const id = Number(req.params.id)
    //validating id is integer
    if(!Number.isInteger(id) || id <= 0){
        return res.status(400).json({
            message: "Invalid issue ID"
        })
    }

    try{
        // find existing issue
        const foundIssue = await Issue.findByPk(id)
        // handle an issue that doesn't exist
        if(!foundIssue){
            return res.status(404).json({ 
                message: "Issue not found"
            })
        }
        if(foundIssue.userId !== req.user.id){
            return res.status(403).json({
                message: "You do not have permission to update the issue"
            })
        }
        // read given statu
        const status = req.body?.status
        // validate submitted statu
        if(typeof status !== "string" || !status.trim()){
            return res.status(400).json({
                message: "Invalid status"
            })
        }
    // allowed inputs
    const allowedStatuses = ["Open", "In Progress", "Resolved"]


    if(!allowedStatuses.includes(status.trim())){
        return res.status(400).json({
            message: "Status is not allowed"
        })
    }
    // change status to on sequelize
    foundIssue.status = status.trim()
    //save the updated issue to sql
    await foundIssue.save()
    // return the updated issue
    return res.status(200).json(foundIssue)
} catch(error){
    console.error("Error updating issue:", error)

    return res.status(500).json({
        message: "Server error updating issue"
    })
    }
}
//* controller for deleting issues
async function deleteIssue(req,res){
    //get issue id
    const id = Number(req.params.id)
    //validate id
    if(!Number.isInteger(id) || id <= 0){
        return res.status(400).json({
            message: "Invalid issue ID"
        })
    }

    try{
    //find the issue
    const foundIssue = await Issue.findByPk(id)

    if(!foundIssue){
        return res.status(404).json({ 
            message: "Issue not found"
        })
    }
    if(foundIssue.userId !== req.user.id){
        return res.status(403).json({
            message: "You do not have permission to delete this issue"
        })
    }
    //remove the issue
    await foundIssue.destroy()

    // send a response
    return res.status(200).json({
        message: "Issue deleted successfully"
        })
    } catch(error){
        console.error("Error deleting issue:", error)

        return res.status(500).json({
            message: "Server error deleting issue"
        })
    }
}
module.exports = { getAllIssues, getIssueById, createIssue, updateIssue, deleteIssue}