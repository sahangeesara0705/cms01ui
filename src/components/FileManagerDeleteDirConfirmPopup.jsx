import React, { useEffect, useState } from 'react';
import axios from 'axios';

const PageManagerDeleteDirConfirmPopup = ({ dirName, selectedDirectory, setDeleteDirConfirmPopup, setSelectedDirectory }) => {

    const [message, setMessage] = useState("");

    const handleDeleteDir = () => {
        const token = localStorage.getItem('token'); // Retrieve the token from local storage

        axios.post('http://localhost:8000/api/cms/files/dir/delete', {
            dir_name: dirName
        }, {
            headers: {
                Authorization: `Bearer ${token}` // Include the token in the Authorization header
            }
        })
        .then(response => {
            console.log(response);
            if (response.data.success) {
                setDeleteDirConfirmPopup(false);
                // Optionally, refresh the page list
                setSelectedDirectory(selectedDirectory); // Trigger useEffect to refresh the list
            }
            else {
                setMessage(response.data.message);
            }
        })
        .catch(error => {
            console.log(error);
            console.error("There was an error deleting the directory!", error);
            setMessage(error.response.data.message);
        });
    }

    return (
        <div className='fixed inset-0 bg-black/50 flex justify-center items-center'>
            <div className='bg-white p-6 rounded shadow-md w-1/3'>
                <h1 className='text-2xl font-bold mb-4'>Delete Directory</h1>
                <p className='mb-4'>Are you sure you want to delete the directory <strong>{dirName}</strong>?</p>
                <div className='flex justify-end'>
                    <button type='button' className='bg-red-500 hover:bg-red-700 text-white py-2 px-4 rounded' onClick={handleDeleteDir}>Delete</button>
                    <button type='button' className='bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-4 rounded ms-2' onClick={() => setDeleteDirConfirmPopup(false)}>Cancel</button>
                </div>
            </div>
        </div>
    );
};

export default PageManagerDeleteDirConfirmPopup;