import { useState } from "react"
import { createIssue } from "../services/api"

//component for reporting community issues
function ReportIssue({token, onIssueCreated}){
    //track form inputs
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [category, setCategory] = useState("")
    //tracking submisstion status
    const [isSubmitting, setIsSubmitting] = useState(false)
    //error messages
    const [errorMessage, setErrorMessage] = useState("")

    //handle form sub
    async function handleSubmit(event){
        event.preventDefault()

        //reset previous feedback
        setErrorMessage("")
        setIsSubmitting(true)

        try{
            const newIssue = await createIssue(
                {
                    title,
                    description,
                    category,
                },
                token
            )
            //Tell app.jsx issue was created
            onIssueCreated(newIssue)
        } catch(error){
            setErrorMessage(error.message)
        } finally {
            //re-enable submit button
            setIsSubmitting(false)
        }
    }

    return (
        <section className="report-container">
            <h2>Report an Issue</h2>
            <p>
                Help improve your community by reporting an issue that needs attention.
            </p>
            <form onSubmit={handleSubmit}>
                {/* issue title */}
                <div>
                    <label htmlFor="issue-title">
                        Issue Title
                    </label>
                    <input
                        type="text"
                        id="issue-title"
                        required
                        value={title}
                        onChange={(event) =>
                            setTitle(event.target.value)
                        }
                    />
                </div>
                {/*issue description*/}
                <div>
                    <label htmlFor="issue-description">
                        description
                    </label>
                    <textarea
                        id="issue-description"
                        required
                        value={description}
                        onChange={(event) =>
                            setDescription(event.target.value)
                        }
                    />
                </div>
                {/* issue category */}
                <div>
                    <label htmlFor="issue-category">
                        category
                    </label>
                    <input
                        type="text"
                        id="issue-category"
                        required
                        value={category}
                        onChange={(event) =>
                            setCategory(event.target.value)
                        }
                    />
                </div>
                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Submitting..." : "Submit Issue"}
                </button>
                {errorMessage && (
                    <p role="alert">{errorMessage}</p>
                )}
            </form>
        </section>
    )
}
export default ReportIssue