function Navbar({ setPage }) {
    return (
        <nav>
            <button onClick={() => setPage("dashboard")}>
                Dashboard
            </button>

            <button onClick={() => setPage("calendar")}>
                Calendar
            </button>

            <button onClick={() => setPage("tasks")}>
                Tasks
            </button>

            <button onClick={() => setPage("groups")}>
                Groups
            </button>
        </nav>
    );
}

export default Navbar;