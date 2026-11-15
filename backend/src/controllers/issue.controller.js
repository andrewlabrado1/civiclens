let issues = [
    {
    id: 27,
    title: "Broken Streetlight",
    description: "Streetlight has been out for three nights.",
    category: "Streetlight",
    status: "Open",
    createdAt: new Date().toISOString()
    }
]

let nextIssueId = 28

// controller that will give us all issues
function getAllIssues(req, res){
    res.json(issues)
}

//controller finding one issue
function getIssueById(req, res){
    // read the id from the url
    const id = Number(req.params.id)

    //check if the issue id is a positive integer
    if(!Number.isInteger(id) || id <= 0){
        return res.status(400).json({
            message: "Invalid issue ID"
        })
    }

    // find issue that matches requested id
    const foundIssue = issues.find(issue => issue.id === id)
    // check whether issue found
    if(!foundIssue){
        return res.status(404).json({ message: "Issue not found" })
    }
    // return the matching issue to the client
    res.json(foundIssue)
}

//controller for creating community issues
function createIssue(req,res){
    //extract the submitted data
    const { title, description, category } = req.body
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
    // assign the next available id
    const id = nextIssueId
    // increment the counter for future issues
    nextIssueId++
    //generate the new issue
    const newIssue = {
        id,
        title: title.trim(),
        description: description.trim(),
        category: category.trim(),
        status: "Open",
        createdAt: new Date().toISOString()
    }
    // add it to the array
    issues.push(newIssue)
    //send the response
    return res.status(201).json(newIssue)
}

function updateIssue(req,res){
    // get and convert requested issue id
    const id = Number(req.params.id)
    //validating id is integer
    if(!Number.isInteger(id) || id <= 0){
        return res.status(400).json({
            message: "Invalid issue ID"
        })
    }
    // find existing issue
    const foundIssue = issues.find(issue => issue.id === id)
    // handle an issue that doesn't exist
    if(!foundIssue){
        return res.status(400).json({ message: "Issue not found"})
    }
    // read given status
    const status = req.body.status
    // validate submitted status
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
    // change status to foundIssue
    foundIssue.status = status.trim()
    // return the updated issue
    return res.status(200).json({foundIssue})
}

function deleteIssue(req,res){
    //get issue id
    const id = Number(req.params.id)
    //validate id
    if(!Number.isInteger(id) || id <= 0){
        return res.status(400).json({
            message: "Invalid issue ID"
        })
    }
    //find the issue
    const foundIssue = issues.find(issue => issue.id === id)
    //handle an issue that doesn't exist
    if(!foundIssue){
        return res.status(404).json({ message: "Issue not found"})
    }
    //remove the issue
    issues = issues.filter(issue => issue.id !== id)
    // send a response
    return res.status(200).json({
        message: "Issue deleted successfully"
    })
}
module.exports = { getAllIssues, getIssueById, createIssue, updateIssue, deleteIssue}