import React, { useEffect, useState } from 'react';
import axios from 'axios';

const DeletePageConfirmPopup = ({ pageName, selectedDirectory, setDeleteConfirmPopup, setSelectedDirectory }) => {

    const [message, setMessage] = useState("");

    const handleDeletePage = () => {
        const token = localStorage.getItem('token'); // Retrieve the token from local storage

        axios.post('http://localhost:8000/api/cms/pages/delete/page', {
            page_name: (selectedDirectory == "" ? "" : selectedDirectory + "/") + pageName
        }, {
            headers: {
                Authorization: `Bearer ${token}` // Include the token in the Authorization header
            }
        })
        .then(response => {
            console.log(response);
            if (response.data.success) {
                setDeleteConfirmPopup(false);
                // Optionally, refresh the page list
                setSelectedDirectory(selectedDirectory); // Trigger useEffect to refresh the list
            }
            else {
                setMessage(response.data.message);
            }
        })
        .catch(error => {
            console.log(error);
            console.error("There was an error deleting the page!", error);
            setMessage(error.response.data.message);
        });
    }

    return (
        <div className='fixed inset-0 bg-black/50 flex justify-center items-center'>
            <div className='bg-white p-6 rounded shadow-md w-1/3'>
                <h1 className='text-2xl font-bold mb-4'>Delete Page</h1>
                <p className='mb-4'>Are you sure you want to delete the page <strong>{pageName}</strong>?</p>
                <div className='flex justify-end'>
                    <button type='button' className='bg-red-500 hover:bg-red-700 text-white py-2 px-4 rounded' onClick={handleDeletePage}>Delete</button>
                    <button type='button' className='bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-4 rounded ms-2' onClick={() => setDeleteConfirmPopup(false)}>Cancel</button>
                </div>
            </div>
        </div>
    );
};

export default DeletePageConfirmPopup;