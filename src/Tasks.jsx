import { useState } from "react";

function Tasks({ tasks, setTasks }) {
    const [taskInput, setTaskInput] = useState("");

    function addTask() {
        if (taskInput.trim() === "") return;

        setTasks([...tasks, {
            id: crypto.randomUUID(),
            name: taskInput,
            completed: false
        }]);

        setTaskInput("");
    }

    function deleteTask(id) {
        setTasks(tasks.filter(task => task.id !== id));
    }

    function toggleTask(id) {
        setTasks(tasks.map(task =>
            task.id === id
                ? { ...task, completed: !task.completed }
                : task
        ));
    }

    return (
        <section>
            <h2>My Tasks:</h2>
            <p>Create and manage your personal tasks here.</p>

            <div className="input-row">
                <input
                    type="text"
                    placeholder="Enter a new task..."
                    value={taskInput}
                    onChange={e => setTaskInput(e.target.value)}
                />

                <button onClick={addTask}>Add Task</button>
            </div>

            <div className="task-list">
                {tasks.map(task => (
                    <div className="task-card" key={task.id}>
                        <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => toggleTask(task.id)}
                        />

                        <span className={task.completed ? "completed" : ""}>
                            {task.name}
                        </span>

                        <button onClick={() => deleteTask(task.id)}>
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Tasks;