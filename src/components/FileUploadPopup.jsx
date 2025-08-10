import { React , useState } from 'react';

const FileUploadPopup = ({ onClose, selectedDirectory }) => {
    const [selectedFiles, setSelectedFiles] = useState([]);
    const [message, setMessage] = useState("");

    const handleFileChange = (event) => {
        setSelectedFiles(event.target.files);
        /* handle file drag and drop */
        const files = event.dataTransfer.files;
        if (files.length > 0) {
            setSelectedFiles(files);
        }
        const fileList = Array.from(files).map(file => file.name).join(', ');
        /*setMessage(`Selected files: ${fileList}`);*/
        event.preventDefault();
        event.stopPropagation();
    };

    const handleUpload = () => {
        const token = localStorage.getItem('token'); // Retrieve the token from local storage
        const formData = new FormData();
        for (let i = 0; i < selectedFiles.length; i++) {
            formData.append('files[]', selectedFiles[i]);
        }
        formData.append('selected_directory', selectedDirectory);

        fetch('http://localhost:8000/api/cms/files/upload', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}` // Include the token in the Authorization header
            },
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                setMessage("Files uploaded successfully!");
                onClose(); // Close the popup after successful upload
            } else {
                setMessage(data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            setMessage("An error occurred during file upload.");
        });
    };
    const handleClose = () => {
        onClose();
    };
    return (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
            <div className="bg-white p-6 rounded shadow-md w-1/3">
                <h1 className="text-2xl font-bold mb-4">Upload Files</h1>
                {/* file drag and drop area */}
                <div className="border-2 border-dashed border-gray-300 p-4 mb-4 rounded" onDragOver={(e) => e.preventDefault()} onDrop={handleFileChange}>
                    <p className="text-center">Drag and drop files here or click to select files</p>
                    <input type="file" multiple onChange={handleFileChange} className="hidden" />
                    <div className="text-center mt-2">
                        <p className="text-sm text-gray-500">Accepted formats: .jpg, .png, .pdf</p>
                    </div>
                </div>
                <p className="text-sm text-gray-500 mb-4">Selected files: {Array.from(selectedFiles).map(file => <p className="text-green-500">{file.name}</p>)}</p>
                <p className="text-sm text-gray-500 mb-4">Total size: {Array.from(selectedFiles).reduce((total, file) => total + file.size, 0)} bytes</p>
                {/*<input type="file" multiple onChange={handleFileChange} className="mb-4" />*/}
                <button type="button" onClick={handleUpload} className="bg-blue-500 hover:bg-blue-700 text-white py-2 px-4 rounded">Upload</button>
                <button type="button" onClick={handleClose} className="bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-4 rounded ms-2">Cancel</button>
                {message && <p className="mt-4 text-red-500">{message}</p>}
            </div>
        </div>
    );
}
export default FileUploadPopup;