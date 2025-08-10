import React from 'react';
import axios from 'axios';
import { useEffect, useState } from 'react';
import LeftSidebar from '../components/LeftSidebar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock } from '@fortawesome/free-solid-svg-icons';

const Logs = () => {
    const [activities, setActivities] = useState([]);
    const [message, setMessage] = useState("");

    useEffect(() => {
        const token = localStorage.getItem('token'); // Retrieve the token from local storage

        axios.get('http://localhost:8000/api/cms/logs/activities/list', {
            headers: {
                Authorization: `Bearer ${token}` // Include the token in the Authorization header
            }
        })
        .then(response => {
            console.log(response);
            if (response.data.success) {
                // {
                //     "success": true,
                //     "activities": [
                //         {
                //             "id": 3,
                //             "user_email": "user@example.com",
                //             "activity_type": "login",
                //             "activity": "User logged in",
                //             "time": "2025-03-30T14:45:33.970994"
                //         },
                //         {
                //             "id": 2,
                //             "user_email": "yashodhae@gmail.com",
                //             "activity_type": "create",
                //             "activity": "Created a new page",
                //             "time": "2025-03-30T14:10:14.197013"
                //         },
                //         {
                //             "id": 1,
                //             "user_email": "user@example.com",
                //             "activity_type": "login",
                //             "activity": "User logged in",
                //             "time": "2025-03-30T14:09:11.617195"
                //         }
                //     ],
                //     "message": "Activities fetched successfully"
                // }
                setActivities(response.data.activities);
            }
            else {
                setMessage(response.data.message);
            }
        })
        .catch(error => {
            console.log(error);
            console.error("There was an error fetching the logs!", error);
            setMessage(error.response.data.message);
        });
    }, []);

    return (
        <div className="flex h-screen">
            {/* Left Sidebar */}
            <LeftSidebar />

            {/* Main Content */}
            <div className="w-10/12 p-6">
                <h1 className="text-3xl font-bold mb-2"><FontAwesomeIcon icon={faClock} className='me-3' />Recent Activities</h1>
                <p className="mb-8 font-light text-gray-600">View the recent activities performed by users on the CMS.</p>
                <table className="w-full border border-gray-200">
                    <thead>
                        <tr className="bg-gray-100">
                            <th className="border border-gray-200 p-2 text-left">User Email</th>
                            <th className="border border-gray-200 p-2 text-left">Activity Type</th>
                            <th className="border border-gray-200 p-2 text-left">Activity</th>
                            <th className="border border-gray-200 p-2 text-left">Time</th>
                        </tr>
                    </thead>
                    <tbody>
                        {activities.map(activity => (
                            <tr key={activity.id}>
                                <td className="border border-gray-200 p-2">{activity.user_email}</td>
                                <td className="border border-gray-200 p-2">{activity.activity_type}</td>
                                <td className="border border-gray-200 p-2">{activity.activity}</td>
                                <td className="border border-gray-200 p-2">{activity.time}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div id="message" className='mb-4 text-sm text-red-500'>{message}</div>
            </div>
        </div>
    );
}

export default Logs;