import { useState, useEffect } from "react";
import { Link } from "react-router";
import Nav from "./components/Nav";
import IssueCard from "./components/IssueCard";
import { getIssues, deleteIssue, updateIssueStatus, getMyVotes, toggleIssueVote } from "./services/api";
import { useAuth } from "./context/auth.Context"
import "./App.css";

function App() {
  const [issues, setIssues] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [deletingIssueId, setDeletingIssueId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedStatus, setSelectedStatus] = useState("All")

  //shared authentication
  const {auth, logout} = useAuth()
  // voting state
  const [votedIssueIds, setVotedIssueIds] = useState([])
  const [votingIssueId, setVotingIssueID] = useState(null)
  const [voteError, setVoteError] = useState("")
  const[isLoadingVotes, setIsLoadingVotes] = useState(
    Boolean(auth?.token)
  )
  //delete an issue through express api
  async function handleDeleteIssue(issueId) {
    if (!auth) {
      setDeleteError("Please log in to delete an issue.");
      return;
    }
    //ask for confirmation
    const confirmed = window.confirm(
      "Are you sure you want to delete this issue? Action cannot be undone",
    );
    //stop if cancelled
    if (!confirmed) {
      return;
    }
    setDeleteError("");
    setDeletingIssueId(issueId);

    try {
      await deleteIssue(issueId, auth.token)
      //remove issue after confrim successful deletion
      setIssues((currentIssues) =>
        currentIssues.filter(
          (issue) => issue.id !== issueId
        )
      );
    } catch (error) {
      //dispaly deletion error
      setDeleteError(error.message);
    } finally {
      //clear the deletion progress state
      setDeletingIssueId(null);
    }
  }

  //update an issues status
  async function handleUpdateStatus(issueId, newStatus) {
    //require auth
    if (!auth) {
      throw new Error("Please log in to update an issue");
    }
    // Call API service
    const updatedIssue = await updateIssueStatus(
      issueId,
      newStatus,
      auth.token
    )

    setIssues((currentIssues) =>
      currentIssues.map((issue) =>
        issue.id === issueId ? updatedIssue : issue,
      ),
    );
    return updatedIssue;
  }
  // Add or remove vote
  async function handleToggleVote(issueId){
    // Require auth
    if(!auth){
      setVoteError("Please log in to vote.")
      return
    }
    //prevent duplicate requests
    if(isLoadingVotes || votingIssueId !== null){
      return
    }
    setVoteError("")
    setVotingIssueID(issueId)

    try{
      //send request to express
      const result = await toggleIssueVote(
        issueId,
        auth.token
      )
      // Update the issue vote count
      setIssues((currentIssues) =>
      currentIssues.map((issue) =>
        issue.id === issueId
        ?{...issue, votes: result.votes }
        : issue
        )
      )
      // Track whether user has voted
      setVotedIssueIds((currentIds) => {
        if(result.voted){
          return currentIds.includes(issueId)
          ? currentIds
          : [...currentIds, issueId]
        }

        return currentIds.filter(
          (id) => id !== issueId
        )
      })
    } catch (error){
      setVoteError(error.message)
    }finally{
      setVotingIssueID(null)
    }
  }
  // clear voting state when logging out
  function handleLogout(){
    setVotedIssueIds([])
    setIsLoadingVotes(false)
    setVoteError("")

    logout()
  }
  // load the users votes
  useEffect(() => {
    if(!auth?.token){
      
      return
    }
    let cancelled = false

    async function loadMyVotes(){
      setIsLoadingVotes(true)

      try{
        const issueIds = await getMyVotes(auth.token)

        if(!cancelled){
          setVotedIssueIds(issueIds)
        }
      } catch (error){
        if(!cancelled){
          setVoteError(error.message)
        }
      } finally {
        if(!cancelled){
          setIsLoadingVotes(false)
        }
      }
    }
    loadMyVotes()

    return () => {
      cancelled = true
    }
  }, [auth?.token])
  useEffect(() => {
    //async function for api request
    async function fetchIssues() {
      try {
        //Shared API service
        const data = await getIssues()

        setIssues(data);
      } catch (error) {
        console.error("Error fetching issues:", error);
        setErrorMessage("Unable to load issues. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    }
    //execute async function
    fetchIssues();
  }, []);

  // filter community issues
  const filteredIssues = issues.filter((issue) => {
    const matchesCategory = 
      selectedCategory === "All" ||
      issue.category === selectedCategory

    const matchesStatus = 
      selectedStatus === "All" || 
      issue.status === selectedStatus

    return matchesCategory && matchesStatus
  })

  const categories = [
    "All",
    ...new Set(issues.map((issue) => issue.category))
  ]

  return (
    <div>
      <Nav />

      <main className="dashboard">
        {/* Auth controls */}
        {auth ? (
          <div>
            <p>
              Signed in as {auth.user.email}
            </p>
            <button
              type="button"
              className="report-button"
              onClick={handleLogout}
            >
              Log Out
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="report-button"
          >
            Log In
          </Link>
        )}
        {/* Community Dashboard */}
            <section className="dashboard-intro">
              <h1>Community Dashboard</h1>
              <p>Discover and track issues in your community</p>
            </section>
            <section className="issues-section">
              <div className="issues-toolbar">
                <h2>Community Issues</h2>
                <Link
                  to="/report"
                  className="report-button"
                  >
                  Report an Issue
                </Link>
              </div>
              {/* filters */}
              <div className="issue-filters">
                <div>
                  <label htmlFor="category-filter">
                    Filter by Category
                  </label>
                  <select
                    id="category-filter"
                    value={selectedCategory}
                    onChange={(event) => {
                      setSelectedCategory(
                        event.target.value
                      )
                    }}
                  >
                    {categories.map((category) => (
                      <option
                        key={category}
                        value={category}
                      >
                        {category === "All"
                        ? "All categories"
                        : category}
                      </option>
                    ))}
                  </select>
                </div>
                {/* filter by status */}
                <div>
                  <label htmlFor="status-filter">
                    Filter by Status
                  </label>
                  <select
                    id="status-filter"
                    value={selectedStatus}
                    onChange={(event) => {
                      setSelectedStatus(
                        event.target.value
                      )
                    }}
                  >
                    <option value="All">
                      All Statuses
                    </option>
                    <option value="Open">
                      Open
                    </option>
                    <option value="In Progress">
                      In Progress
                    </option>
                    <option value="Resolved">
                      Resolved
                    </option>
                  </select>
                </div>
              </div>
              {/* display deletion erros */}
              {deleteError && (
                <p role="alert">
                  {deleteError}
                  </p>
                  )}
                {/* display voting error */}
                {voteError && (
                  <p role="alert">{voteError}</p>
                )}
              {/* Issue list  */}
              <div className="issue-list">
                {isLoading ? (
                  <p>Loading issues...</p>
                ) : errorMessage ? (
                  <p role="alert">{errorMessage}</p>
                ) : issues.length === 0 ? (
                  <p>
                    no issues reported yet. Be the first to report an issue in
                    your community.
                  </p>
                ) : filteredIssues.length === 0? (
                  <p>
                    No issues match your filters. Try another category or status.
                  </p>
                ) : (
                  filteredIssues.map((issue) => (
                    <IssueCard
                      key={issue.id}
                      id={issue.id}
                      title={issue.title}
                      description={issue.description}
                      category={issue.category}
                      status={issue.status}
                      isOwner={auth?.user?.id === issue.userId}
                      onDelete={handleDeleteIssue}
                      isDeleting={deletingIssueId === issue.id}
                      onUpdateStatus = {handleUpdateStatus}
                      votes = {issue.votes ?? 0}
                      hasVoted={votedIssueIds.includes(issue.id)}
                      onVote={handleToggleVote}
                      isVoting={votingIssueId === issue.id}
                      isLoadingVotes={isLoadingVotes}
                    />
                  ))
                )}
              </div>
            </section>
        </main>
    </div>
  );
}

export default App;
