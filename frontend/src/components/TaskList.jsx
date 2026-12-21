
import { useState, useEffect } from "react";

function TaskList({ token }) {

    const [tasks, setTasks] = useState([]);
    const [message, setMessage] = useState("");
    const [selectedStatus, setSelectedStatus] = useState({});

    useEffect(() => {

        const getTasks = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5001/api/v1/task",
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    setMessage(data.message);
                    return;
                }

                setTasks(data.tasks);

            } catch (error) {
                setMessage("Server not responding");
            }
        };

        getTasks();

    }, [token]);

    const handleUpdate = async (id, oldStatus) => {

        try {
            const newStatus = selectedStatus[id] || oldStatus;

            const response = await fetch(
                `http://localhost:5001/api/v1/task/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        status: newStatus
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message);
                return;
            }

            setTasks(
                tasks.map((task) =>
                    task._id === id ? data.task : task
                )
            );

            setMessage(data.message);

        } catch (error) {
            setMessage("Server not responding");
        }
    };

    const handleDelete = async (id) => {

        try {
            const response = await fetch(
                `http://localhost:5001/api/v1/task/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message);
                return;
            }

            setTasks(tasks.filter((task) => task._id !== id));

            setMessage(data.message);

        } catch (error) {
            setMessage("Server not responding");
        }
    };

    return (
        <div>
            <h2>Task Management</h2>

            {message && <p>{message}</p>}

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Due Date</th>
                        <th>Assigned To</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {tasks.map((task) => (
                        <tr key={task._id}>
                            <td>{task.title}</td>

                            <td>{task.description}</td>

                            <td>{task.priority}</td>

                            <td>
                                <select
                                    value={selectedStatus[task._id] || task.status}
                                    onChange={(e) =>
                                        setSelectedStatus({
                                            ...selectedStatus,
                                            [task._id]: e.target.value
                                        })
                                    }
                                >
                                    <option value="pending">Pending</option>
                                    <option value="in-progress">In Progress</option>
                                    <option value="completed">Completed</option>
                                </select>
                            </td>

                            <td>
                                {new Date(task.dueDate).toLocaleDateString()}
                            </td>

                            <td>{task.assignedTo?.name}</td>

                            <td>
                                <button
                                    onClick={() =>
                                        handleUpdate(task._id, task.status)
                                    }
                                >
                                    Update
                                </button>

                                {" "}

                                <button
                                    onClick={() => handleDelete(task._id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {tasks.length === 0 && !message && (
                <p>No tasks available</p>
            )}

        </div>
    );
}

export default TaskList;
