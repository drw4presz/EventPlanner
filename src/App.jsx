import { useState, useEffect } from "react";
import Header from "./Header.jsx";
import Navbar from "./Navbar.jsx";
import Tasks from "./Tasks.jsx";
import Calendar from "./Calendar.jsx";
import Groups from "./Groups.jsx";
import Dashboard from "./Dashboard.jsx";
import "./style.css";

function App() {
    const [page, setPage] = useState("dashboard");

    const [tasks, setTasks] = useState(() => {
        return JSON.parse(localStorage.getItem("tasks")) || [];
    });

    const [events, setEvents] = useState(() => {
        return JSON.parse(localStorage.getItem("events")) || [];
    });

    const [groups, setGroups] = useState(() => {
        return JSON.parse(localStorage.getItem("groups")) || [];
    });

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    useEffect(() => {
        localStorage.setItem("events", JSON.stringify(events));
    }, [events]);

    useEffect(() => {
        localStorage.setItem("groups", JSON.stringify(groups));
    }, [groups]);

    return (
        <div>
            <Header />
            <Navbar setPage={setPage} />

            <main>
                {page === "dashboard" && 
                <Dashboard tasks={tasks}events={events}groups={groups}/>
                }

                {page === "calendar" &&
                    <Calendar events={events} setEvents={setEvents} />
                }

                {page === "tasks" &&
                    <Tasks tasks={tasks} setTasks={setTasks} />
                }

                {page === "groups" &&
                    <Groups groups={groups} setGroups={setGroups} />
                }
            </main>
        </div>
    );
}

export default App;