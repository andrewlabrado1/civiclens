import {useState} from "react"

//registration component
function Register({onRegisterSuccess}){
    //track registration from inputs
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const[confirmPassword, setConfirmPassword] = useState("")
    //store errors
    const [errorMessage, setErrorMessage] = useState("")
    //track registration
    const[isSubmitting, setIsSubmitting] = useState(false)

    //handle form sub
    async function handleSubmit(event){
        event.preventDefault()

        //clear
        setErrorMessage("")

        //check passwords match
        if(password !== confirmPassword){
            setErrorMessage("Passwords do not match.")
            return
        }
        //show registration processing
        setIsSubmitting(true)
        try{
            //send registration req to express
            const response = await fetch(
                "http://localhost:3000/auth/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    // send only required fields
                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            )
            //handle unsuccessful registration
            if(!response.ok){
                if(response.status === 409){
                    throw new Error(
                        "An account with this email already exists"
                    )
                }
                throw new Error(
                    "Unable to create accoutn. Pleasee try again."
                )
            }
            //read the new registered user data
            const data = await response.json()
            //notify app.jsx of success
            onRegisterSuccess(data.email)

        } catch (error){
            //dispaly if failed
            setErrorMessage(
                error instanceof TypeError
                ? "Unable to connect to the server."
                : error.message
            )
        } finally {
            //re-enable submit btn
            setIsSubmitting(false)
        }
    }
    return(
        <section className="register-container">
            <h2>Create an Account</h2>

            <p>
                Join CivicLens and help improve your community.
            </p>

            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="register-email">
                        Email
                    </label>
                    <input
                        type="email"
                        id="register-email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(event) =>
                            setEmail(event.target.value)
                        }
                    />
                </div>
                <div>
                    <label htmlFor="register-password">
                        Password
                    </label>
                    <input
                        type="password"
                        id="register-password"
                        autoComplete="new-password"
                        minLength={12}
                        required
                        value={password}
                        onChange={(event) =>
                            setPassword(event.target.value)
                        }
                    />
                </div>
                <div>
                    <label htmlFor="confirm-password">
                        Confirm Password
                    </label>
                    <input
                        type="password"
                        id="confirm-password"
                        autoComplete="new-password"
                        required
                        value={confirmPassword}
                        onChange={(event) =>
                            setConfirmPassword(event.target.value)
                        }
                    />
                </div>
                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Creating Account..." : "Create Account"}
                </button>

                {/* display errors */}
                {errorMessage && (
                    <p role="alert">{errorMessage}</p>
                )}

            </form>
        </section>
    )
}

export default Register