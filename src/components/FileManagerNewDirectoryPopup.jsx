import React, { useEffect, useState } from 'react';
import axios from 'axios';

const FileManagerNewDirectoryPopup = ({ selectedDirectory, setNewDirectoryPopup, setSelectedDirectory }) => {

    const [newDirectoryName, setNewDirectoryName] = useState("")
    const [message, setMessage] = useState("")

    const handleCreateDirectory = (e) => {
        // Implement creating a new directory
        // Similar to handleCreatePage
        // Use POST request to http://localhost:8000/api/cms/pages/dir/create
        e.preventDefault();
        if (newDirectoryName.trim() === "") {
            return;
        }

        const token = localStorage.getItem('token'); // Retrieve the token from local storage

        axios.post('http://localhost:8000/api/cms/files/dir/create', {
            dir_name: (selectedDirectory == "" ? "" : selectedDirectory + "/") + newDirectoryName
        }, {
            headers: {
                Authorization: `Bearer ${token}` // Include the token in the Authorization header
            }
        })
        .then(response => {
            if (response.data.success) {
                setNewDirectoryPopup(false);
                setNewDirectoryName("");
                // Optionally, refresh the page list
                setSelectedDirectory(selectedDirectory); // Trigger useEffect to refresh the list
            }
        })
        .catch(error => {
            console.log(error)
            console.error("There was an error creating the directory!", error);
            setMessage(error.response.data.message)
        });
    }

    return (
        <div className='fixed inset-0 bg-black/50 flex justify-center items-center'>
            <div className='bg-white p-6 rounded shadow-md w-1/3'>
                <h1 className='text-2xl font-bold mb-4'>New Directory</h1>
                <form onSubmit={handleCreateDirectory}>
                    <div className='mb-4'>
                        <label htmlFor='name' className='block text-sm font-medium text-gray-700'>Name</label>
                        <input
                            type='text'
                            id='name'
                            name='name'
                            className='mt-1 p-2 block w-full border border-gray-200 rounded-md focus:border-blue-300 focus:ring focus:ring-blue-200/50'
                            onChange={e => setNewDirectoryName(e.target.value)}
                        />
                    </div>
                    <div id="message" className='mb-4 text-sm text-red-500'>{message}</div>
                    <div className='flex justify-end'>
                        <button type='submit' className='bg-blue-500 hover:bg-blue-700 text-white py-2 px-4 rounded'>Create</button>
                        <button type='button' className='bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-4 rounded ms-2' onClick={() => setNewDirectoryPopup(false)}>Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default FileManagerNewDirectoryPopup;