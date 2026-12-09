function Dashboard({ tasks, events, groups, members }) {
    const pendingTasks = tasks.filter(task => !task.completed);

    const upcomingEvents = events
        .filter(event => {
            const [year, month, day] = event.date.split("-").map(Number);
            const eventDate = new Date(year, month - 1, day);
            const today = new Date();

            today.setHours(0, 0, 0, 0);

            return eventDate >= today;
        })
        .sort((a, b) => new Date(a.date) - new Date(b.date));

    return (
        <section>
            <h2>Dashboard</h2>
            <p>{members
        ? "Overview of your group's schedule and responsibilities."
        : "Welcome to your personal Event Planner."
    }
</p>

            <div className="dashboard-grid">

                <article className="dashboard-card">
                    <h3>Upcoming Events</h3>
                    <div className="dashboard-count">
                        {upcomingEvents.length}
                    </div>

                    {upcomingEvents.length === 0 && (
                        <p>No upcoming events.</p>
                    )}

                    {upcomingEvents.slice(0, 5).map(event => (
                        <div className="dashboard-item" key={event.id}>
                            <strong>{event.name}</strong>
                            <p>{event.date}</p>
                        </div>
                    ))}
                </article>

                <article className="dashboard-card">
                    <h3>Pending Tasks</h3>
                    <div className="dashboard-count">
                        {pendingTasks.length}
                    </div>

                    {pendingTasks.length === 0 && (
                        <p>No pending tasks.</p>
                    )}

                    {pendingTasks.slice(0, 5).map(task => (
                        <div className="dashboard-item" key={task.id}>
                            {task.name}
                        </div>
                    ))}
                </article>

               <article className="dashboard-card">
    <h3>{members ? "Group Members" : "My Groups"}</h3>

    <div className="dashboard-count">
        {members ? members.length : groups.length}
    </div>

    {members ? (
        <>
            {members.length === 0 && (
                <p>No members added yet.</p>
            )}

            {members.slice(0, 5).map(member => (
                <div className="dashboard-item" key={member.id}>
                    {member.name}
                </div>
            ))}
        </>
    ) : (
        <>
            {groups.length === 0 && (
                <p>No groups created.</p>
            )}

            {groups.slice(0, 5).map(group => (
                <div className="dashboard-item" key={group.id}>
                    <strong>{group.name}</strong>
                    <p>{group.members.length} members</p>
                </div>
            ))}
        </>
    )}
</article>

            </div>
        </section>
    );
}

export default Dashboard;