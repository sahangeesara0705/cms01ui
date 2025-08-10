/**
 * state => page
 * send request to "http://localhost:8000/api/cms/pages/editor/page/get" and get the page data
 * pass params 'page, jwt token from cookies' as post data example: index
 * example response:
 * {
    "success": true,
    "message": "Page data loaded",
    "page": {
        "title": "Home",
        "created-by": "sahan@gmail.com",
        "created-at": "2025-04-26",
        "components": {
            "component": "header"
        },
        "html": {
            "component": "header"
        }
    }
}
    show page name, created by, created at in the view
    header and sidebar should be in the view
 */
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../components/Header';
import LeftSidebar from '../components/LeftSidebar';
import Component from '../components/Component';

const PageEditor = () => {
    const { page } = useParams();
    const [pageData, setPageData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPageData = async () => {
            try {
                const response = await fetch(`http://localhost:8000/api/cms/pages/editor/page/get`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                    },
                    body: JSON.stringify({ page })
                });

                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }

                const data = await response.json();
                setPageData(data.page);
            } catch (error) {
                console.error('Error fetching page data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchPageData();
    }, [page]);
    if (loading) {
        return <div>Loading...</div>;
    }
    if (!pageData) {
        return <div>Error loading page data</div>;
    }
    return (
        <div className="flex flex-col h-screen">
            <div className="flex flex-1">
                <LeftSidebar />
                <div className="flex-1 p-4">
                    <h1 className="text-2xl font-bold mb-4">{pageData.title}</h1>
                    <p>Created by: {pageData['created-by']}</p>
                    <p>Created at: {pageData['created-at']}</p>
                    {/* Render the page content here */}
                    <div dangerouslySetInnerHTML={{ __html: pageData.html }} />
                    <div className="border">
                        {pageData.html.component.map((component, index) => (
                            <div key={index} className="p-2 border-b relative">
                                <Component key={index} name={component} />
                                <button className="absolute top-2 right-2 bg-green-500 hover:bg-red-700 text-white py-1 px-2 rounded">
                                    Edit
                                </button>
                            </div>
                        ))}
                    </div>
                    <Component name={pageData.html.component}></Component>
                </div>
            </div>
        </div>
    );
}
export default PageEditor;