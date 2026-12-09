//Location for backend URL
const API_BASE_URL = 
    import.meta.env.VITE_API_BASE_URL ||
    "http://localhost:3000"

//Fetch every community issue
export async function getIssues(){
    const response = await fetch(`${API_BASE_URL}/issues`)

    if(!response.ok){
        throw new Error("Failed to fetch issues")
    }
    return response.json()
}
//Fetch one issue
export async function getIssue(id, signal){
    const response = await fetch(
        `${API_BASE_URL}/issues/${encodeURIComponent(id)}`,
        {signal}
    )
    //Handle issue tha doesnt exist
    if(response.status === 404){
        throw new Error("Issue not found.")
    }
    if(!response.ok){
        throw new Error("Unable to lead this issue.")
    }
    return response.json()
}
// Delete an issue using its ID and JWT
export async function deleteIssue(issueId, token) {
    const response = await fetch(
        `${API_BASE_URL}/issues/${encodeURIComponent(issueId)}`,
        {
            method: "DELETE",
            headers:{
                Authorization: `Bearer ${token}`,
            },
        }
    )
    // Handle expired or invalid JWT
    if(response.status === 401){
        throw new Error(
            "Your session has expired. Please log in again"
        )
    }
    // Handle other unsuccessful responses
    if(!response.ok){
        throw new Error("Unable to delete this issue.")
    }
}

// Update an issues status
export async function updateIssueStatus(
    issueId,
    newStatus,
    token
) {
    const response = await fetch(
        `${API_BASE_URL}/issues/${encodeURIComponent(issueId)}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                status: newStatus,
            }),
        }
    )
    // Handle auth errors
    if (response.status === 401) {
        throw new Error(
            "Your session has expired. Please log in again."
        )
    }
    // Handle ownership errors
    if (response.status === 403){
        throw new Error(
            "You can only update issues you created "
        )
    }
    // Handle other unsuccessful responses
    if(!response.ok){
        throw new Error("Unable to update issue status.")
    }
    // Return updated issue from postgreSQL
    return response.json()
}
// Register a new user
export async function registerUser(email, password){
    //send registration info to express
    const response = await fetch(
        `${API_BASE_URL}/auth/register`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                email,
                password,
            }),
        }
    )
    // Handle duplicates
    if(response.status === 409){
        throw new Error(
            "Please check your email and password."
        )
    }
    // Handle other unsuccessful responses
    if(!response.ok){
        throw new Error(
            "Unable to create account. Please try again."
        )
    }
    // Return the regsitered users info
    return response.json()
}

//log in an exisisting user
export async function loginUser(email, password){
    const response = await fetch(
        `${API_BASE_URL}/auth/login`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
        
            body: JSON.stringify({
            email,
            password,
            }),
        }
    )
    // Handle incorrect credentials
    if(response.status === 401){
        throw new Error("Invalid email or password.")
    }
    // Handle invalid request info
    if(response.status === 400){
        throw new Error(
            "Please enter a valid email and password"
        )
    }
    // Handle other unsuccessful req
    if(!response.ok){
        throw new Error(
            "Unable to log in. Please try again."
        )
    }
    //retrun the jwt and user info
    return response.json()
}

// Create an issue
export async function createIssue(issueData, token){
    //send information to express
    const response = await fetch (
        `${API_BASE_URL}/issues`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization:`Bearer ${token}`
            },
            body: JSON.stringify(issueData),
        }
    )
    // Handle auth errors
    if(response.status === 401) {
        throw new Error(
            "Your session has expired. Please log in again."
        )
    }
    // Handle invalid issue info
    if(response.status === 400){
        throw new Error(
            "Please check your issue details."
        )
    }
    // Handle any other unsuccessful response
    if(!response.ok){
        throw new Error(
            "Unable to create issue. Please try again."
        )
    }
    return response.json()
}

// Get issues the current user voted on
export async function getMyVotes(token) {
    const response = await fetch(
        `${API_BASE_URL}/issues/votes/me`,
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`
            },
        }
    )
    // expired or invlaid jwt
    if(response.status === 401){
        throw new Error(
            "Your session has expired. Please log in again."
        )
    }
    // handle other errors
    if (!response.ok){
        throw new Error("Unable to load your votes.")
    }
    const data = await response.json()

    // Return the array of issue ids
    return data.issueIds
}

// Upvote or remove and existing vote
export async function toggleIssueVote(issueId, token){
    const response = await fetch(
        `${API_BASE_URL}/issues/${encodeURIComponent(issueId)}/vote`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    )
    // Handle expired or invalid jwt
    if(response.status === 401){
        throw new Error(
            "Your session has expired. Please log in again"
        )
    }
    // Handle other errors
    if(!response.ok) {
        throw new Error("Unable to update your vote.")
    }
    // Return updated vote info
    return response.json()
}