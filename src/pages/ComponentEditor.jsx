import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import LeftSidebar from '../components/LeftSidebar';
import { set } from 'react-hook-form';
import CodeEditor from '../components/CodeEditor';

const ComponentEditor = (name) => {
    const { component } = useParams();
    const [componentData, setComponentData] = useState();
    const [loading, setLoading] = useState(true);

    const updateComponentData = async () => {
        try {
            const response = await fetch(`http://localhost:8000/api/cms/pages/editor/component/update`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify({ component: component, data: componentData })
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

    useEffect(() => {
        const fetchComponentData = async () => {
            try {
                const response = await fetch(`http://localhost:8000/api/cms/pages/editor/component/get`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                    },
                    body: JSON.stringify({ component: component })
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
    }, [component]);
    if (loading) {
        return <div>Loading...</div>;
    }
    if (!componentData) {
        return <div>Error loading page data</div>;
    }
    return <CodeEditor code={componentData.html} name={componentData.name} updateComponentData={updateComponentData} setComponentData={setComponentData} componentData={componentData}/>;
}
export default ComponentEditor;