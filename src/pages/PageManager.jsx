import React, { useEffect, useState } from 'react';
import axios from 'axios';
import LeftSidebar from '../components/LeftSidebar';
import NewPagePopup from '../components/NewPagePopup';
import NewDirectoryPopup from '../components/NewDirectoryPopup';
import DeletePageConfirmPopup from '../components/DeletePageConfirmPopup';
import DeleteDirConfirmPopup from '../components/DeleteDirConfirmPopup';
import PageRenamePopup from '../components/PageRenamePopup';
import DirectoryRenamePopup from '../components/DirectoryRenamePopup';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFile, faFileCirclePlus, faFileCode, faFolder, faTrash, faICursor, faCopy, faFolderPlus } from "@fortawesome/free-solid-svg-icons";
import { set } from 'react-hook-form';

const PageManager = () => {
    const [pages, setPages] = useState([]);
    const [directories, setDirectories] = useState([]);
    const [selectedDirectory, setSelectedDirectory] = useState("");
    const [newPagePopup, setNewPagePopup] = useState(false);
    const [newDirectoryPopup, setNewDirectoryPopup] = useState(false);
    const [newDirectoryName, setNewDirectoryName] = useState("");
    const [deletePageConfirmPopup, setDeletePageConfirmPopup] = useState(false);
    const [deleteDirConfirmPopup, setDeleteDirConfirmPopup] = useState(false);
    const [selectedPage, setSelectedPage] = useState("");
    const [selectedDir, setSelectedDir] = useState("");
    const [pageRenamePopup, setPageRenamePopup] = useState(false);
    const [directoryRenamePopup, setDirectoryRenamePopup] = useState(false);

    const fetchPages = () => {
        const token = localStorage.getItem('token'); // Retrieve the token from local storage

        axios.get('http://localhost:8000/api/cms/pages/list', {
            headers: {
                Authorization: `Bearer ${token}` // Include the token in the Authorization header
            }
        })
        .then(response => {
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
                const rootItems = response.data.structure.filter(item => item.folder === selectedDirectory);
                const directoryList = rootDirectories.map(folder => 
                    ({
                        name: folder.folder,
                        size: folder.size + "B",
                        shared: 'No', // Hardcoded shared status
                        lastEdited: '2023-10-01' // Hardcoded last edited date
                    })
                );
                const pageList = rootItems.flatMap(folder => 
                    folder.files.map(file => ({
                        name: file.name,
                        size: file.size + "B",
                        shared: 'No', // Hardcoded shared status
                        lastEdited: '2023-10-01' // Hardcoded last edited date
                    }))
                );
                setPages(pageList);
                setDirectories(directoryList);
            }
        })
        .catch(error => {
            console.error("There was an error fetching the page list!", error);
        });
    };

    useEffect(() => {
        fetchPages();
    }, [selectedDirectory, newPagePopup, newDirectoryPopup, deletePageConfirmPopup, deleteDirConfirmPopup, pageRenamePopup, directoryRenamePopup]);

    const handleDeletePage = (pageName) => {
        setSelectedPage(pageName);
        setDeletePageConfirmPopup(true);
    }

    const handleDeleteDirectory = (dirName) => {
        // Implement deleting a directory
        // Similar to handleDeletePage
        // Use POST request to http://localhost:8000/api/cms/pages/dir/delete
        const token = localStorage.getItem('token'); // Retrieve the token from local storage
        setSelectedDir(dirName);
        setDeleteDirConfirmPopup(true);
    }

    const handleRenamePage = (pageName) => {
        setSelectedPage(pageName);
        setPageRenamePopup(true);
    }

    const handleRenameDirectory = (dirName) => {
        // Implement renaming a directory
        // Similar to handleRenamePage
        // Use POST request to http://localhost:8000/api/cms/pages/dir/rename
        setSelectedDir(dirName);
        setDirectoryRenamePopup(true);
    }

    return (
        <div className='flex flex-1 overflow-y-auto'>
            {/* Left Sidebar */}
            <LeftSidebar />
            <div className='flex-1 p-6'>
                <div className='flex items-center mb-4'>
                    <h1 className='text-2xl font-bold'><FontAwesomeIcon icon={faFile} className='me-3' />Page Manager</h1>
                    <div className='flex justify-end ms-auto'>
                        <button className='bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-4 rounded me-2' onClick={() => setNewDirectoryPopup(true)}>
                            <FontAwesomeIcon icon={faFolderPlus} className="me-2" />New Directory
                        </button>
                        <button className='bg-blue-500 hover:bg-blue-700 text-white py-2 px-4 rounded' onClick={() => setNewPagePopup(true)}>
                            <FontAwesomeIcon icon={faFileCirclePlus} className="me-2" />New Page
                        </button>
                    </div>
                </div>
                <div className='flex items-center mb-2 bg-gray-100 p-2 rounded'>
                    <a href='#' className='text-blue-500 hover:underline' onClick={() => setSelectedDirectory("")}>home</a>
                    <span className='mx-2'>/</span>
                    {selectedDirectory.split('/').map((item, index) => item == '' ? '' : (
                        <span key={index}>
                            <a href='#' className='text-blue-500 hover:underline' onClick={() => setSelectedDirectory(selectedDirectory.split('/').slice(0, index + 1).join('/'))}>{item}</a>
                            <span className='mx-2'>/</span>
                        </span>
                    ))}
                </div>
                <table className='table-auto w-full border-collapse'>
                    <thead className='pb-4'>
                        <tr className='border-b border-gray-300'>
                            <th className='text-left font-light text-gray-500 py-2'>Name</th>
                            <th className='text-left font-light text-gray-500 py-2'>Size</th>
                            <th className='text-left font-light text-gray-500 py-2'>Shared</th>
                            <th className='text-left font-light text-gray-500 py-2'>Last Edited</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {directories.map((item, index) => !item.name.startsWith(selectedDirectory) && item.name != selectedDirectory ? '' : (
                            (selectedDirectory != "" ? item.name[selectedDirectory.length] == "/" : true) &&
                            item.name.substr(selectedDirectory.length + 1).indexOf("/") == -1 ?
                            <tr key={index} className='border-b border-gray-100 hover:bg-gray-100'>
                                <td className='py-2'>
                                    <a href='#'
                                    className='underline hover:text-blue-800'
                                    onClick={() => setSelectedDirectory(item.name)}
                                    >
                                        <FontAwesomeIcon icon={faFolder} className="me-3" />
                                        {item.name[selectedDirectory.length] == "/" ? item.name.substr(selectedDirectory.length + 1) : item.name}
                                    </a>
                                </td>
                                <td className='py-2 text-gray-500'>-</td>
                                <td className='py-2 text-gray-500'>-</td>
                                <td className='py-2 text-gray-500'>{item.lastEdited}</td>
                                <td>
                                    <button className='hover:text-blue-500'><FontAwesomeIcon icon={faCopy} className="me-6" /></button>
                                    <button className='hover:text-blue-500' onClick={() => handleRenameDirectory(item.name)}><FontAwesomeIcon icon={faICursor} className="me-6" /></button>
                                    <button className='hover:text-red-500' onClick={() => handleDeleteDirectory(item.name)}><FontAwesomeIcon icon={faTrash} className="me-1" /></button>
                                </td>
                            </tr> :
                            ''
                        ))}
                        {pages.map((item, index) => (
                            <tr key={index} className='border-b border-gray-100 hover:bg-gray-100'>
                                <td className='py-2'><a href='#' className='underline hover:text-blue-800'><FontAwesomeIcon icon={faFileCode} className="me-3" />{item.name}</a></td>
                                <td className='py-2 text-gray-500'>{item.size}</td>
                                <td className='py-2 text-gray-500'>{item.shared}</td>
                                <td className='py-2 text-gray-500'>{item.lastEdited}</td>
                                <td>
                                    <button className='hover:text-blue-500'><FontAwesomeIcon icon={faCopy} className="me-6" /></button>
                                    <button className='hover:text-blue-500' onClick={() => handleRenamePage(item.name)}><FontAwesomeIcon icon={faICursor} className="me-6" /></button>
                                    <button className='hover:text-red-500' onClick={() => handleDeletePage(item.name)}><FontAwesomeIcon icon={faTrash} className="me-1" /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {newPagePopup && (
                    <NewPagePopup
                        selectedDirectory={selectedDirectory}
                        setNewPagePopup={setNewPagePopup}
                        setSelectedDirectory={setSelectedDirectory}
                    />
                )}
                {newDirectoryPopup && (
                    <NewDirectoryPopup
                        selectedDirectory={selectedDirectory}
                        setNewDirectoryPopup={setNewDirectoryPopup}
                        setSelectedDirectory={setSelectedDirectory}
                    />
                )}
                {deletePageConfirmPopup && (
                    <DeletePageConfirmPopup
                        pageName={selectedPage}
                        selectedDirectory={selectedDirectory}
                        setDeleteConfirmPopup={setDeletePageConfirmPopup}
                        setSelectedDirectory={setSelectedDirectory}
                    />
                )}
                {deleteDirConfirmPopup && (
                    <DeleteDirConfirmPopup
                        dirName={selectedDir}
                        selectedDirectory={selectedDirectory}
                        setDeleteDirConfirmPopup={setDeleteDirConfirmPopup}
                        setSelectedDirectory={setSelectedDirectory}
                    />
                )}
                {pageRenamePopup && (
                    <PageRenamePopup
                        pageName={selectedPage}
                        selectedDirectory={selectedDirectory}
                        setPageRenamePopup={setPageRenamePopup}
                        setSelectedDirectory={setSelectedDirectory}
                    />
                )}
                {directoryRenamePopup && (
                    <DirectoryRenamePopup
                        dirName={selectedDir}
                        selectedDirectory={selectedDirectory}
                        setDirectoryRenamePopup={setDirectoryRenamePopup}
                        setSelectedDirectory={setSelectedDirectory}
                    />
                )}
            </div>
        </div>
    );
};

export default PageManager;