import { useState, useEffect } from "react";
import Nav from "./components/Nav";
import IssueCard from "./components/IssueCard";
import Login from "./components/Login";
import ReportIssue from "./components/ReportIssue";
import Register from "./components/Register";
import "./App.css";

function App() {
  const [issues, setIssues] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [showLogin, setShowLogin] = useState(false);
  const [auth, setAuth] = useState(null);
  const [showReport, setShowReport] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [deletingIssueId, setDeletingIssueId] = useState(null);
  const[showRegister, setShowRegister] = useState(false)
  const [registrationMessage, setRegistrationMessage] = useState("")

  function handleLoginSuccess(loginData) {
    setAuth({
      user: loginData.user,
      token: loginData.token,
    });
    setShowLogin(false);
    setRegistrationMessage("")
  }

  function handleRegisterSuccess(email){
    //dispaly on login screen
    setShowRegister(false)
    setShowLogin(true)

    //let user know succeeded
    setRegistrationMessage(
      `Account created for ${email}. Please log in.`
    )
  }

  function handleLogout() {
    setAuth(null);
    setShowLogin(false);
    setShowReport(false);
  }
  //what happens when report an issue is clicked
  function handleReportClick() {
    if (!auth) {
      //require login before showing form
      setShowLogin(true);
      return;
    }
    setShowReport(true);
  }
  //handle successfully created issue
  function handleIssueCreated(newIssue) {
    //add issue to array
    setIssues((currentIssues) => [newIssue, ...currentIssues]);
    //return to dashborad
    setShowReport(false);
  }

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
      //send authenticated delete req
      const response = await fetch(`http://localhost:3000/issues/${issueId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${auth.token}`,
        },
      });
      // handle unsuccessful response
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error("Your session has expired. Please log in again.");
        }
        throw new Error("Unable to delete this issue.");
      }
      //remove issue after confrim successful deletion
      setIssues((currentIssues) =>
        currentIssues.filter((issue) => issue.id !== issueId),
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

    //send authenticated put request
    const response = await fetch(`http://localhost:3000/issues/${issueId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${auth.token}`,
      },
      body: JSON.stringify({
        status: newStatus,
      }),
    });
    //handle unsuccessfull responses
    if (!response.ok) {
      if (response.status === 401) {
        throw new Error("Your session has expired. Please log in again");
      }
      if (response.status === 403) {
        throw new Error("You can only update issues you created");
      }
      throw new Error("Unable to update issue status.");
    }
    //read the updated issue from express
    const updatedIssue = await response.json();
    setIssues((currentIssues) =>
      currentIssues.map((issue) =>
        issue.id === issueId ? updatedIssue : issue,
      ),
    );
    return updatedIssue;
  }
  useEffect(() => {
    //async function for api request
    async function fetchIssues() {
      try {
        //send GET request to express
        const response = await fetch("http://localhost:3000/issues");
        //check for failed http response
        if (!response.ok) {
          throw new Error("failed to fetch issues");
        }
        //convert json into js data
        const data = await response.json();
        //store database issues in react state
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

  return (
    <div>
      <Nav />

      <main className="dashboard">
        {auth ? (
          <div>
            <p>Signed in as {auth.user.email}</p>
            <button
              type="button"
              className="report-button"
              onClick={handleLogout}
            >
              Log Out
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="report-button"
            onClick={() => {
              //if login or register is open, return to dashboard
              if(showLogin || showRegister){
                setShowLogin(false)
                setShowRegister(false)
                setRegistrationMessage("")
              }else{
                //otherwise open login
                setShowLogin(true)
                setShowRegister(false)
                setShowReport(false)
              }
            }}
          >
            {showLogin || showRegister
            ? "Back to Dashboard"
            : "Log In"}
          </button>
        )}
        {showRegister ? (
          <section>
            <Register onRegisterSuccess={handleRegisterSuccess}/>
            <button
              type="button"
              onClick={() => {
                setShowRegister(false)
                setShowLogin(true)
              }}
            >
              Already have an account? Log in
            </button>
          </section>
        ) : showLogin ? (
          <section>
            {registrationMessage && (
              <p role="status">{registrationMessage}</p>
            )}
            <Login onLoginSuccess={handleLoginSuccess} />
            <button
              type="button"
              onClick={() => {
                setShowLogin(false)
                setShowRegister(true)
                setRegistrationMessage("")
              }}
              >
                Don't have an account? Create One
            </button>
          </section>
        ): showReport ? (
          //display report form
          <section>
            <button type="button" onClick={() => setShowReport(false)}>
              Back to Dashboard
            </button>
            {/* pass logged in user jwt to report issue */}
            <ReportIssue
              token={auth.token}
              onIssueCreated={handleIssueCreated}
            />
          </section>
        ) : (
          <>
            <section className="dashboard-intro">
              <h1>Community Dashboard</h1>
              <p>Discover and track issues in your community</p>
            </section>
            <section className="issues-section">
              <div className="issues-toolbar">
                <h2>Recent Issues</h2>
                <button
                  type="button"
                  className="report-button"
                  onClick={handleReportClick}
                >
                  Report an Issue
                </button>
              </div>
              {/* display deletion erros */}
              {deleteError && <p role="alert">{deleteError}</p>}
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
                ) : (
                  issues.map((issue) => (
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
                    />
                  ))
                )}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
