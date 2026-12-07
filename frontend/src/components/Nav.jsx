import "./Nav.css"

function Nav() {
    return(
        <header className="site-header">
            <nav className="site-nav">
                <a href="/" className="nav-logo">
                    CivicLens
                </a>

                <span className="nav-label">
                    Community Issues
                </span>
            </nav>
        </header>
    )
}

export default Nav