import {useState} from "react"
import { loginUser } from "../services/api"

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
            // Use API service
            const data = await loginUser(email, password)

            //send jwt and user data to app.jsx
            onLoginSuccess(data)

        } catch(error){
            // Display login errors
            setMessage(
                error instanceof TypeError
                ? "Unable to connect to the server."
                : error.message
            )
        } finally{
            setIsSubmitting(false)
        }
    }

    return (
        <section className="login-container">
            <h2>Welcome Back</h2>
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
                    <label htmlFor="password">
                        Password
                    </label>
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