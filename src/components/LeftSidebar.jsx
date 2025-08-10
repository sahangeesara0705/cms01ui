import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle, faGithub } from "@fortawesome/free-brands-svg-icons";
import { faFile, faFolder, faGear } from "@fortawesome/free-solid-svg-icons";

const LeftSidebar = () => {
    return (
        <div className="w-2/12 max-w-20 flex">
            <div className="bg-blue-500 text-3xl text-white p-4 max-w-20">
                <ul className='flex flex-col items-center gap-2'>
                    <li className="mb-2"><a href="/page-manager"><FontAwesomeIcon icon={faFile} className="me-2" /></a></li>
                    <li className="mb-2"><a href="/file-manager"><FontAwesomeIcon icon={faFolder} className="me-2" /></a></li>
                    <li className="mb-2"><a href="#"><FontAwesomeIcon icon={faGear} className="me-2" /></a></li>
                </ul>
            </div>
        </div>
    );
};

export default LeftSidebar;