import { useState } from "react";

function CreateTask({ token, onTaskCreated }) {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("medium");
    const [status, setStatus] = useState("pending");
    const [dueDate, setDueDate] = useState("");
    const [assignedTo, setAssignedTo] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                "http://localhost:5001/api/v1/task",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        title,
                        description,
                        priority,
                        status,
                        dueDate,
                        assignedTo
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message);
                return;
            }

            setMessage(data.message);

            setTitle("");
            setDescription("");
            setPriority("medium");
            setStatus("pending");
            setDueDate("");
            setAssignedTo("");

            onTaskCreated();

        } catch {
            setMessage("Server not responding");
        }
    };

    return (
        <div>
            <h2>Create New Task</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Task Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <br /><br />

                <textarea
                    placeholder="Task Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />

                <br /><br />

                <label>Priority:</label>

                <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>

                <br /><br />

                <label>Status:</label>

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                </select>

                <br /><br />

                <label>Due Date:</label>

                <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    placeholder="Enter Employee ID"
                    value={assignedTo}
                    onChange={(e) => setAssignedTo(e.target.value)}
                    required
                />

                <br /><br />

                <button type="submit">
                    Create Task
                </button>

            </form>

            <p>{message}</p>
        </div>
    );
}


export default CreateTask;