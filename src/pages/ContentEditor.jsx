import React, { useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const  ContentEditor = () => {
    const [content, setContent] = useState("");

    return (
        <div className="p-4">
            <ReactQuill
                theme="snow"
                value={content}
                onChange={setContent}
                className="bg-white"
            />
        </div>
    );
};

export default ContentEditor;