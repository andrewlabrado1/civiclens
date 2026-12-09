import { Link, useNavigate} from "react-router"

import Nav from "../components/Nav"
import ReportIssue from "../components/ReportIssue"

import { useAuth } from "../context/auth.Context"

function ReportPage(){
    const { auth } = useAuth()
    const navigate = useNavigate()

    function handleIssueCreated(){
        // db already contains issue
        // app.jsx will fetch latest when it mounts
        navigate("/", { replace: true})
    }

    return(
        <>
            <Nav />
            <main className="dashboard">
                <Link to="/">Back to Dashboard</Link>

                <ReportIssue
                    token={auth?.token}
                    onIssueCreated={handleIssueCreated}
                />
            </main>
        </>
    )
}

export default ReportPage