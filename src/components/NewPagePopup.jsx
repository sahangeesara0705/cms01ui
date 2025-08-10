import React, { useEffect, useState } from 'react';
import axios from 'axios';

const NewPagePopup = ({ selectedDirectory, setNewPagePopup, setSelectedDirectory }) => {

    const [newPageName, setNewPageName] = useState("");
    const [message, setMessage] = useState("");

    const handleCreatePage = (e) => {
        e.preventDefault();
        if (newPageName.trim() === "") {
            return;
        }

        const token = localStorage.getItem('token'); // Retrieve the token from local storage

        axios.post('http://localhost:8000/api/cms/pages/create/page', {
            page_name: (selectedDirectory == "" ? "" : selectedDirectory + "/") + newPageName + ".html"
        }, {
            headers: {
                Authorization: `Bearer ${token}` // Include the token in the Authorization header
            }
        })
        .then(response => {
            console.log(response);
            if (response.data.success) {
                setNewPagePopup(false);
                setNewPageName("");
                // Optionally, refresh the page list
                setSelectedDirectory(selectedDirectory); // Trigger useEffect to refresh the list
            }
            else {
                setMessage(response.data.message);
            }
        })
        .catch(error => {
            console.log(error);
            console.error("There was an error creating the page!", error);
            setMessage(error.response.data.message);
        });
    };

    return (
        <div className='fixed inset-0 bg-black/50 flex justify-center items-center'>
            <div className='bg-white p-6 rounded shadow-md w-1/3'>
                <h1 className='text-2xl font-bold mb-4'>New Page</h1>
                <form onSubmit={handleCreatePage}>
                    <div className='mb-4'>
                        <label htmlFor='name' className='block text-sm font-medium text-gray-700'>Name</label>
                        <div className='flex items-center'>
                            <input
                                type='text'
                                id='name'
                                name='name'
                                className='mt-1 p-2 block me-2 w-full border border-gray-200 rounded-md focus:border-blue-300 focus:ring focus:ring-blue-200/50'
                                onChange={e => setNewPageName(e.target.value)}
                            />
                            <span className='text-md text-gray-500'>.html</span>
                        </div>
                    </div>
                    <div id="message" className='mb-4 text-sm text-red-500'>{message}</div>
                    <div className='flex justify-end'>
                        <button type='submit' className='bg-blue-500 hover:bg-blue-700 text-white py-2 px-4 rounded'>Create</button>
                        <button type='button' className='bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-4 rounded ms-2' onClick={() => setNewPagePopup(false)}>Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default NewPagePopup;