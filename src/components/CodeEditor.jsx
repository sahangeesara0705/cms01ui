import React, { useState } from 'react';
import Editor from '@monaco-editor/react';

export default function CodeEditor({ name, code, updateComponentData, setComponentData, componentData }) {
    // const [code, setCode] = useState(code || '');

    return (
        <div style={{ height: "500px", border: "1px solid #ccc"}}>
            <div className="w-full p-2 bg-gray-200 text-gray-700 font-semibold flex items-center">
                <p className="mb-0 pe-2 me-auto">{name}</p>
                <button className="bg-blue-500 hover:bg-red-700 text-white py-2 px-4 rounded" onClick={() => updateComponentData()}>Save</button>
            </div>
            <Editor
                height="100%"
                defaultLanguage="html"
                theme="vs-dark"
                value={code}
                onChange={(value) => setComponentData({ ...componentData, html: value })}
                options={{
                    fontSize: 14,
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    wordWrap: 'on',
                }}
            />
        </div>
    );
}