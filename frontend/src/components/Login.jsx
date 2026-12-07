import {useState} from "react"

function Login({ onLoginSuccess }){
    //store the email
    const [email, setEmail] = useState("")
    //store the password
    const [password, setPassword] = useState("")
    //store feedback for user
    const [message, setMessage] = useState("")
    //track login request
    const[isSubmitting, setIsSubmitting] = useState(false)
    // handles our form submission
    async function handleSubmit(event){
        // prevent browser from reloading the page
        event.preventDefault()

        //clear old messages
        setMessage("")
        setIsSubmitting(true)

        try{
            //send login request to express
            const response = await fetch(
                "http://localhost:3000/auth/login",
            {
                method: "POST",

                headers:{
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email,
                    password
                })
            }
            )
            //convert the response to js data
            const data = await response.json()
            //check login fail
            if(!response.ok){
                throw new Error("Invalid email or password")
            }
            //did backend return token?
            if(!data.token || !data.user){
                throw new Error("Login response missing data")
            }

            onLoginSuccess(data)
        } catch(error){
            console.error("Login request failed:", error.message)

            setMessage(
                "Unable to log in. Check your credentials and connection."
            )
        } finally{
            setIsSubmitting(false)
        }
    }

    return (
        <section className="login-container">
            <h2>Welcom Back</h2>
            <p>Log in to your CivicLens account.</p>

            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id = "email"
                        name = "email"
                        autoComplete="username"
                        required
                        value = {email}

                        onChange={(event) =>
                            setEmail(event.target.value)
                        }
                    />
                </div>
                <div>
                    <label htmlFor="password"></label>
                    <input
                        type="password"
                        id = "password"
                        name="password"
                        autoComplete="current-password"
                        required
                        value={password}

                        onChange={(event) =>
                            setPassword(event.target.value)
                        }
                    />
                </div>
                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Logging In..." : "Log In"}
                </button>
                {message && <p role = "status">{message}</p>}
            </form>
        </section>
    )
}

export default Login