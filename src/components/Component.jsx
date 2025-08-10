import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import LeftSidebar from '../components/LeftSidebar';
import { set } from 'react-hook-form';
import CodeEditor from './CodeEditor';

const Component = (name) => {
    const { component } = useParams();
    const [componentData, setComponentData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchComponentData = async () => {
            try {
                const response = await fetch(`http://localhost:8000/api/cms/pages/editor/component/get`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                    },
                    body: JSON.stringify({ component: name.name })
                });

                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }

                const data = await response.json();
                setComponentData(data.component);
            } catch (error) {
                console.error('Error fetching page data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchComponentData();

        const updateComponentData = async () => {
            try {
                const response = await fetch(`http://localhost:8000/api/cms/pages/editor/component/update`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                    },
                    body: JSON.stringify({ component: name.name, html: componentData.html })
                });

                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }

                const data = await response.json();
                setComponentData(data.component);
            } catch (error) {
                console.error('Error updating component data:', error);
            }
        };
    }, [component]);
    if (loading) {
        return <div>Loading...</div>;
    }
    if (!componentData) {
        return <div>Error loading page data</div>;
    }
    return (
        <div>
            <div dangerouslySetInnerHTML={{__html: componentData.html}}></div>
        </div>
    );
    return <CodeEditor code={componentData.html} />;
}
export default Component;