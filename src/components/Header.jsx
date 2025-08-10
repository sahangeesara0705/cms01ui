import React, { useEffect, useState } from "react";
import axios from "axios";

const Header = () => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem('token');
        axios.get("http://localhost:8000/api/users/info", {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
            .then(response => {
                if (response.data.success) {
                    setUser(response.data.user);
                }
            })
            .catch(error => {
                console.error("There was an error fetching the user data!", error);
            });
    }, []);

    return (
        <header className="text-black p-4 border-b border-gray-200 flex items-center w-full bg-white">
            <h1 className="text-2x1 font-bold text-lg">CMS01</h1>
            {user && (
                <div className="ml-auto flex items-center gap-4">
                    <div className="image-wrapper border rounded-full w-10 h-10 overflow-hidden">
                        <img
                            src="https://randomuser.me/api/portraits/women/1.jpg" // Placeholder image
                            alt="Profile"
                        />
                    </div>
                    <div className="text-sm font-light">{user.name}</div>
                </div>
            )}
        </header>
    );
};

export default Header;