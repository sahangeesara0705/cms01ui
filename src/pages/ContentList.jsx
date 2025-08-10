import React, { useEffect, useState} from "react";
import axios from "axios";

const ContentList = () => {
    const [content, setContent] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:1337/content").then((response) => {
            setContent(response.data);
        }).catch((error) => {
            console.error(error);
        });
    }, []);

    return (
        <div className="p-4">
            <h1 className="text-2x1 font-bold mb-4">Content List</h1>
            <ul>
                {content.map((item) => (
                    <li key={item.id} className="mb-2 p-2 bg-gray-100 rounded">{item.title}</li>
                ))}
            </ul>
        </div>
    )
};

export default ContentList;