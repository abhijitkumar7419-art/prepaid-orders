import { useState } from "react";
import Landing from "./pages/Landing.jsx";
import Profile from "./pages/Profile.jsx";
import "./App.css";
export default function App() {
    const [user, setUser] = useState(null);

    const handleConnected = (connectedUser) => {
        setUser(connectedUser);
    };

    const handleDisconnect = () => {
        setUser(null);
    };

    if (user) {
        return <Profile user={user} onDisconnect={handleDisconnect} />;
    }

    return <Landing onConnected={handleConnected} />;
}