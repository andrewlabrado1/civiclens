import { useState } from "react";
import "./IssueCard.css";
import { Link } from "react-router"

function IssueCard({
    id,
    title,
    description,
    category,
    status,
    isOwner,
    onDelete,
    isDeleting,
    onUpdateStatus,
    votes,
    hasVoted,
    onVote,
    isVoting,
    isLoadingVotes,
}) {
    //track editing
    const [isEditing, setIsEditing] = useState(false);
    //store selected status
    const [selectedStatus, setSelectedStatus] = useState(status);
    //track if we are saving
    const[isUpdating, setIsUpdating] = useState(false)
    //track update errors
    const [updateError, setUpdateError] = useState("")

    //open the editing form
    function handleEditClick() {
        //current status
        setSelectedStatus(status);
        //clear any previous
        setUpdateError("")
        //display the edit form
        setIsEditing(true);
    }
    function handleCancelEdit() {
        setIsEditing(false);
    }

    async function handleSaveStatus(){
        setUpdateError("")
        setIsUpdating(true)

        try{
            //ask app.jsx to update issue
            await onUpdateStatus(id, selectedStatus)
            //close after success
            setIsEditing(false)
        } catch(error){
            //keep open if save fails
            setUpdateError(
                error.message || "Unable to update issue stats."
            )
        } finally{
            //re-enable editing controls
            setIsUpdating(false)
        }
    }
    return (
        <article className="issue-card">
            <h3 className="issue-title">{title}</h3>
            <Link
                to={`/issues/${id}`}
                className="issue-details-link"
            >
                View Details
            </Link>
            <p className="issue-description">{description}</p>

            <p className="issue-category">Category: {category}</p>

            <span
                className={`issue-status status-${status
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}
            >
                {status}
            </span>

            {/* voting controls */}
            <div className="issue-voting">
                {/* display total */}
                <span className="issue-vote-count">
                    {votes} {votes === 1 ? "Vote" : "Votes"}
                </span>
                {/* Upvote or remove */}
                <button
                    type="button"
                    className={
                        hasVoted
                            ? "issue-vote-button is-voted"
                            : "issue-vote-button"
                    }
                    onClick={() => onVote(id)}
                    disabled={
                        isVoting || isLoadingVotes || isDeleting
                    }
                    aria-pressed={hasVoted}
                >
                    {isVoting
                    ? "Updating..."
                    : hasVoted
                        ?"▲ Upvoted"
                        :"△ Upvote"}
                </button>
            </div>
            {isOwner && (
                <div>
                    <p className="issue-owner">You Reported this issue</p>
                    {isEditing ? (
                        <div className="issue-edit-form">
                            <label htmlFor={`status-${id}`}>Update Status</label>
                            {/*status drope down */}
                            <select
                                id={`status-${id}`}
                                value={selectedStatus}
                                onChange={(event) => setSelectedStatus(event.target.value)}
                            >
                                <option value="Open">Open</option>

                                <option value="In Progress">In Progress</option>

                                <option value="Resolved">Resolved</option>
                            </select>

                            <div className="issue-actions">
                                <button type="button" className="issue-edit-button" disabled={isUpdating} onClick={handleSaveStatus}>
                                    {isUpdating ? "Saving..." : "Save Changes"}
                                </button>

                                <button type="button" disabled={isUpdating} onClick={handleCancelEdit}>
                                    Cancel
                                </button>
                            </div>
                            {updateError && (
                                <p role="alert">{updateError}</p>
                            )}
                        </div>

                    ) : (
                        <div className="issue-actions">
                            {/*enable edit button*/}
                            <button
                                type="button"
                                className="issue-edit-button"
                                disabled={isDeleting}
                                onClick={handleEditClick}
                            >
                                Edit
                            </button>

                            <button
                                type="button"
                                className="issue-delete-button"
                                disabled={isDeleting}
                                onClick={() => onDelete(id)}
                            >
                                {isDeleting ? "Deleting..." : "Delete"}
                            </button>
                        </div>
                    )}
                </div>
            )}
        </article>
    );
}

export default IssueCard;
