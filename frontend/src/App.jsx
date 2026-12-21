
import { useState } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import TaskList from "./components/TaskList";
import CreateTask from "./components/CreateTask";
import CreateUser from "./components/CreateUser";

function App() {

    const [loginData, setLoginData] = useState(null);
    const [taskRefresh, setTaskRefresh] = useState(0);

    const handleLogin = (data) => {

        if (data.user.role !== "admin") {
            alert("Only Admin can access this panel");
            return;
        }

        setLoginData(data);
    };

    if (!loginData) {
        return <Login onLogin={handleLogin} />;
    }

    return (
        <div>
            <h1>Welcome {loginData.user.name}</h1>

            <Dashboard token={loginData.token} />

            <CreateUser token={loginData.token} />

            <CreateTask
                token={loginData.token}
                onTaskCreated={() => setTaskRefresh(taskRefresh + 1)}
            />

            <TaskList
                key={taskRefresh}
                token={loginData.token}
            />

        </div>
    );
}

export default App;
