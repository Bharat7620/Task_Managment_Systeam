import { useState, useEffect } from "react";

function Dashboard({ token }) {

    const [report, setReport] = useState(null);
    const [message, setMessage] = useState("");

    useEffect(() => {

        const getReport = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5001/api/v1/reports",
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

                setReport(data.report);

            } catch (error) {
                setMessage("Server not responding");
            }
        };

        getReport();

    }, [token]);

    if (message) {
        return <p>{message}</p>;
    }

    if (!report) {
        return <p>Loading dashboard...</p>;
    }

    return (
        <div>
            <h1>Admin Dashboard</h1>

            <div>
                <h3>Total Tasks</h3>
                <p>{report.totalTasks}</p>
            </div>

            <div>
                <h3>Pending Tasks</h3>
                <p>{report.pendingTasks}</p>
            </div>

            <div>
                <h3>In Progress Tasks</h3>
                <p>{report.inProgressTasks}</p>
            </div>

            <div>
                <h3>Completed Tasks</h3>
                <p>{report.completedTasks}</p>
            </div>

        </div>
    );
}

export default Dashboard;