import { Link, useNavigate } from "react-router";

import Nav from "../components/Nav"
import Register from "../components/Register";

function RegisterPage(){
    const navigate = useNavigate()

    // navigate after successful registration
    function handleRegisterSuccess(email){
        navigate("/login", {
            replace: true,
            state: {
                registrationMessage:
                `Account created for ${email}. Please log in`,
            }
        })
    }
    return (
        <>
            <Nav />

            <main className="dashboard">
                <Register
                    onRegisterSuccess={handleRegisterSuccess}
                />
                <p>
                    Already have an account?{" "}
                    <Link to="/login">Log In</Link>
                </p>
                <Link to="/">Back to Dashboard</Link>
            </main>
        </>
    )
}

export default RegisterPage