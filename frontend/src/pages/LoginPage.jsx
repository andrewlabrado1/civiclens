import { Link, useNavigate, useLocation } from "react-router"

// Reuse existing components
import Nav from "../components/Nav"
import Login from "../components/Login"

//access shared auth
import { useAuth } from "../context/auth.Context"

function LoginPage() {
    const { login } = useAuth();
    // navigate after login
    const navigate = useNavigate();

    // Read navigation info
    const location = useLocation();

    // Remember wher ethe user wanted to go
    const destination = location.state?.from?.pathname || "/";

    // Handle successful login
    function handleLoginSuccess(loginData) {
        // Save JWT and user through authprovider
        login(loginData);

        // Return to the orginally requested page
        navigate(destination, { replace: true });
    }

    return (
        <>
            <Nav />
            <main className="dashboard">
                {/* Registration success feedback */}
                {location.state?.registrationMessage && (
                    <p role="status">{location.state.registrationMessage}</p>
                )}

                {/* Reuse login form */}
                <Login onLoginSuccess={handleLoginSuccess} />
                <p>
                    Don't have an account? <Link to="/register">Create One</Link>
                </p>

                <Link to="/">Back to Dashboard</Link>
            </main>
        </>
    );
}

export default LoginPage