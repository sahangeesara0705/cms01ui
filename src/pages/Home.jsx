import React from 'react';
import LeftSidebar from '../components/LeftSidebar';

const Home = () => {
    return (
        <div className="flex h-screen">
            {/* Left Sidebar */}
            <LeftSidebar />

            {/* Main Content */}
            <div className="w-10/12 p-6">
                <h1 className="text-3xl font-bold mb-2">Welcome to CMS01 Dashboard</h1>
                <p className="mb-8 font-light text-gray-600">Get started by exploring the various management tools available on the left panel. Customize your experience through settings and access essential files and pages.</p>
                <div className="grid grid-cols-3 gap-4">
                    <div className="p-6 rounded shadow-md">
                        <h2 className="text-xl font-bold mb-4">Recent Activities</h2>
                        <p className="text-gray-600">No recent activities</p>
                    </div>
                    <div className="p-6 rounded shadow-md">
                        <h2 className="text-xl font-bold mb-4">Statistics</h2>
                        <p className="text-2xl font-bold text-blue-600">100</p>
                        <p className="text-sm">Total Users</p>
                    </div>
                    <div className="p-6 rounded shadow-md">
                        <h2 className="text-xl font-bold mb-4">Notifications</h2>
                        <p className="text-2xl font-bold text-blue-600">5</p>
                        <p className="text-sm">New Notifications</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;