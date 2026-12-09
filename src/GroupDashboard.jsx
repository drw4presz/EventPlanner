import { useState } from "react";
import Dashboard from "./Dashboard.jsx";
import Calendar from "./Calendar.jsx";
import Tasks from "./Tasks.jsx";

function GroupDashboard({ group, updateGroup, onBack }) {
    const [page, setPage] = useState("dashboard");

    const tasks = group.tasks || [];
    const events = group.events || [];

    function setTasks(newTasks) {
        updateGroup(group.id, { tasks: newTasks });
    }

    function setEvents(newEvents) {
        updateGroup(group.id, { events: newEvents });
    }

    return (
        <section>
            <button className="back-button" onClick={onBack}>
                ← Back to Groups
            </button>

            <div className="workspace-header">
                <h2>{group.name}</h2>
                <p>Group Workspace · {group.members.length} members</p>
            </div>

            <div className="group-nav">
                <button onClick={() => setPage("dashboard")}>
                    Dashboard
                </button>

                <button onClick={() => setPage("calendar")}>
                    Calendar
                </button>

                <button onClick={() => setPage("tasks")}>
                    Tasks
                </button>

                <button onClick={() => setPage("members")}>
                    Members
                </button>
            </div>

            {page === "dashboard" && (
                <Dashboard
                    tasks={tasks}
                    events={events}
                    groups={[]}
                    members={group.members}
                />
            )}

            {page === "calendar" && (
                <Calendar events={events} setEvents={setEvents} />
            )}

            {page === "tasks" && (
                <Tasks tasks={tasks} setTasks={setTasks} />
            )}

            {page === "members" && (
                <section>
                    <h2>Group Members</h2>

                    {group.members.length === 0 && (
                        <p>No members added yet.</p>
                    )}

                    {group.members.map(member => (
                        <div className="task-card" key={member.id}>
                            <span>{member.name}</span>
                        </div>
                    ))}
                </section>
            )}
        </section>
    );
}

export default GroupDashboard;