import React from "react";

export default function Dashboard() {
    const userEmail = localStorage.getItem("userEmail");


    return (
        <div>
            <h2>Bienvenue !</h2>
            {userEmail && <p>Connecté avec : {userEmail}</p>}

        </div>
    );
}
