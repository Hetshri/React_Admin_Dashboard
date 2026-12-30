import { useContext } from "react";
import UserContext from "./context/UserContext";

function Profile() {
    const username = useContext(UserContext);

    return (
        <div>
            <h2>Welcome, {username}!</h2>
        </div>
    )
}

export default Profile;