import { useEffect, useState } from "react";

// React Router tools
import { useParams, Link } from "react-router";
import{getIssue} from "../services/api"

function IssueDetail() {
    // Read the issue ID from the URL
    const { id } = useParams();

    //Track issue data, loading, and errors
    const [issue, setIssue] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");

    //Fetch one issue when the page loads
    useEffect(() => {
        //Cancel the request if we leave the page
        const controller = new AbortController();

        async function fetchIssue() {
            setIsLoading(true)
            setErrorMessage("")
            setIssue(null)

            try {
                const data = await getIssue(
                    id,
                    controller.signal
                )
                //Save the issue in React state
                setIssue(data);
            } catch (error) {
                if (error.name !== "AbortError") {
                    setErrorMessage(error.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        }

        fetchIssue();

        return () => controller.abort();
    }, [id]);

    return (
        <main className="dashboard">
            <section className="issues-section">
                {/*Navigation back to dashboard */}
                <Link to="/">Back to Community Issues</Link>

                {isLoading ? (
                    <p>Loading issue...</p>
                ) : errorMessage ? (
                    <p role="alert">{errorMessage}</p>
                ) : issue ? (
                    <article>
                        <h1>{issue.title}</h1>

                        <p>
                            <strong>Category:</strong> {issue.category}
                        </p>

                        <p>
                            <strong>Status:</strong> {issue.status}
                        </p>

                        <p>
                            <strong>Community Votes:</strong> {issue.votes ?? 0}
                        </p>

                        <h2>Description</h2>
                        <p>{issue.description}</p>
                    </article>
                ) : (
                    <p>Issue not found.</p>
                )}
            </section>
        </main>
    );
}

export default IssueDetail;
