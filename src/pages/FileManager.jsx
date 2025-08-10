import React, { useEffect, useState } from 'react';
import axios from 'axios';
import LeftSidebar from '../components/LeftSidebar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash, faImages, faFolder, faCopy, faICursor } from '@fortawesome/free-solid-svg-icons';
import FileUploadPopup from '../components/FileUploadPopup';
import DeleteFileConfirmPopup from '../components/DeleteFileConfirmPopup';
import FileManagerNewDirectoryPopup from '../components/FileManagerNewDirectoryPopup';
import FileManagerDeleteDirConfirmPopup from '../components/FileManagerDeleteDirConfirmPopup';
import { set } from 'react-hook-form';

const FileManager = () => {
    const [files, setFiles] = useState([]);
    const [directories, setDirectories] = useState([]);
    const [selectedFile, setSelectedFile] = useState(null);
    const [message, setMessage] = useState("");
    const [showFileUploadPopup, setShowFileUploadPopup] = useState(false);
    const [showSpinner, setShowSpinner] = useState(false);
    const [selectedDirectory, setSelectedDirectory] = useState("");
    const [deleteFileConfirmPopup, setDeleteFileConfirmPopup] = useState(false);
    const [deleteFileName, setDeleteFileName] = useState("");
    const [newDirectoryPopup, setNewDirectoryPopup] = useState(false);
    const [deleteDirConfirmPopup, setDeleteDirConfirmPopup] = useState(false);
    const [items, setItems] = useState([]);
    const handleFileUploadClick = () => {
        setShowFileUploadPopup(true);
    };
    const handleClosePopup = () => {
        setShowFileUploadPopup(false);
    };

    const handleDeleteFileClick = (fileName) => {
        setDeleteFileName(fileName);
        setDeleteFileConfirmPopup(true);
    };

    const handleDeleteDirClick = (dirName) => {
        setDeleteFileName(dirName);
        setDeleteDirConfirmPopup(true);
    };

    useEffect(() => {
        const token = localStorage.getItem('token'); // Retrieve the token from local storage
        setShowSpinner(true);

        axios.get('http://localhost:8000/api/cms/files/list', {
            headers: {
                Authorization: `Bearer ${token}` // Include the token in the Authorization header
            }
        })
        .then(response => {
            console.log(response);
            if (response.data.success) {
                const rootDirectories = response.data.structure.filter(item => {
                    let folderPath = item.folder;
                    // if item.folder contains selectedDirectory at the beginning return true
                    console.log("folder path: " + folderPath);
                    console.log("selected directory: " + selectedDirectory);
                    console.log(folderPath.startsWith(selectedDirectory) && folderPath !== selectedDirectory);
                    if (folderPath.startsWith(selectedDirectory) && folderPath !== selectedDirectory) {
                        return true;
                    }
                    return false;
                });
                setItems(response.data.structure);
                const directoryList = rootDirectories.map(folder => 
                    ({
                        name: folder.folder,
                        size: folder.size + "B",
                        shared: 'No', // Hardcoded shared status
                        lastEdited: '2023-10-01' // Hardcoded last edited date
                    })
                );
                setDirectories(directoryList);
                setShowSpinner(false);
                /* setFiles(response.data.files); */
                /* setShowSpinner(false); */
            }
            else {
                setMessage(response.data.message);
            }
        }
        )
        .catch(error => {
            console.log(error);
            console.error("There was an error fetching the files!", error);
            setMessage(error.response.data.message);
        });
    }
    , [showFileUploadPopup, deleteFileConfirmPopup, newDirectoryPopup, deleteDirConfirmPopup]);
    useEffect(() => {
        const selectedItems = items.filter(item => item.folder === selectedDirectory);
        /* setItems(items.filter(item => item.folder === selectedDirectory)); */
        const pageList = selectedItems.flatMap(folder => 
            folder.files.map(file => 
                ({
                    name: file.name,
                    size: file.size + "B",
                    mime_type: file.mime_type
                })
            )
        );
        setFiles(pageList);
    }, [items, selectedDirectory]);
    return (
        <div className="flex flex-1 overflow-y-auto">
            <LeftSidebar />
            {showSpinner ?
            <div className="spinner-border flex items-center justify-center w-full h-screen flex-col">
                {/* spnning circle */}
                <span className='spinner-border animate-spin inline-block w-8 h-8 border-4 rounded-full text-blue-500 mb-4' role="status">
                    <span className="hidden">Loading...</span>
                </span>
                <span className="visually-hidden">Loading...</span>
            </div> :
            <div className="flex-1 p-4">
                <div className='flex items-center justify-between mb-2'>
                    <h1 className="text-2xl font-bold mb-4"><FontAwesomeIcon icon={faImages} className='me-2'/>File Manager</h1>
                    {message && <p className="text-red-500">{message}</p>}
                    <div className='flex justify-between mb-4'>
                        <button className='bg-blue-500 text-white rounded p-2 px-4 me-2' onClick={() => setShowFileUploadPopup(true)}>Upload File</button>
                        <button className='bg-green-500 text-white rounded p-2 px-4' onClick={() => setNewDirectoryPopup(true)}>Create Folder</button>
                    </div>
                </div>
                <div className='flex items-center mb-8 bg-gray-100 p-2 rounded'>
                    <a href='#' className='text-blue-500 hover:underline' onClick={() => setSelectedDirectory("")}>home</a>
                    <span className='mx-2'>/</span>
                    {selectedDirectory.split('/').map((item, index) => item == '' ? '' : (
                        <span key={index}>
                            <a href='#' className='text-blue-500 hover:underline' onClick={() => setSelectedDirectory(selectedDirectory.split('/').slice(0, index + 1).join('/'))}>{item}</a>
                            <span className='mx-2'>/</span>
                        </span>
                    ))}
                </div>
                <div className="grid grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                    {directories.map((directory, index) => !directory.name.startsWith(selectedDirectory) && directory.name != selectedDirectory ? '' : (
                        (selectedDirectory != "" ? directory.name[selectedDirectory.length] == "/" : true) &&
                        directory.name.substr(selectedDirectory.length + 1).indexOf("/") == -1 ?
                        <div key={index} className="rounded shadow shadow-md bg-white overflow-hidden relative border-1 border-gray-100 hover:border-1 hover:border-blue-500 transition duration-200">
                            <div className='flex items-center justify-center h-32 bg-gray-200' onClick={() => {
                                setSelectedDirectory(directory.name);
                                setSelectedFile(null);
                                setFiles([]);
                            }}>
                                <FontAwesomeIcon icon={faFolder} className='text-5xl text-center' />
                            </div>
                            <button className='absolute top-2 right-2 bg-red-500 text-white rounded p-1 px-2' onClick={() => handleDeleteDirClick(directory.name)}>
                                <FontAwesomeIcon icon={faTrash} />
                            </button>
                            <div className='p-4'>
                                <p className="text-sm font-bold mb-1">{directory.name[selectedDirectory.length] == "/" ? directory.name.substr(selectedDirectory.length + 1) : directory.name}</p>
                            </div>
                        </div> :
                        ''
                    ))}
                    {files.map((file, index) => (
                        <div key={index} className="rounded shadow shadow-md bg-white overflow-hidden relative border-1 border-gray-100 hover:border-1 hover:border-blue-500 transition duration-200">
                            <img src={`http://localhost:8000/static/images/${(selectedDirectory == "" ? "" : selectedDirectory + "/") + file.name}`} alt={file.name} className="w-full h-32 object-contain bg-gray-200" />
                            <button className='absolute top-2 right-2 bg-red-500 text-white rounded p-1 px-2' onClick={() => handleDeleteFileClick(file.name)}>
                                <FontAwesomeIcon icon={faTrash} />
                            </button>
                            <div className='p-4'>
                                <p className="text-sm font-bold mb-1">{file.name}</p>
                                <p className='text-sm text-gray-500'>Type: {file.mime_type[0]}</p>
                                <p className='text-sm text-gray-500'>Size: {file.size} bytes</p>
                            </div>
                        </div>
                    ))}
                </div>
                {showFileUploadPopup && (
                    <FileUploadPopup onClose={handleClosePopup} selectedDirectory={selectedDirectory} />
                )}
                {deleteFileConfirmPopup && (
                    <DeleteFileConfirmPopup fileName={deleteFileName} setDeleteConfirmPopup={setDeleteFileConfirmPopup} setSelectedDirectory={setSelectedDirectory} />
                )}
                {newDirectoryPopup && (
                    <FileManagerNewDirectoryPopup setNewDirectoryPopup={setNewDirectoryPopup} selectedDirectory={selectedDirectory} setSelectedDirectory={setSelectedDirectory} />
                )}
                {deleteDirConfirmPopup && (
                    <FileManagerDeleteDirConfirmPopup dirName={deleteFileName} selectedDirectory={selectedDirectory} setDeleteDirConfirmPopup={setDeleteDirConfirmPopup} setSelectedDirectory={setSelectedDirectory} />
                )}
            </div>
            }
        </div>
    );
}
export default FileManager;