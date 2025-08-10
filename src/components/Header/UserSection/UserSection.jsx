import React, { useState, useEffect } from 'react';

import CompanyCount from '../CompanyCount/CompanyCount';
import LoggedUser from '../LoggedUser/LoggedUser';
import './LoggedUser.css';

import avatar_user from '../../../assets/avatar_user.png'

const UserSection = ({ isAuthorized, userName, userPicture, setUserName, setUserPicture, isMobile, isMenuVisible }) => {
    const [isLoadingActions, setIsLoadingActions] = useState(true);

    useEffect(() => {
        setIsLoadingActions(true);
        setTimeout(() => {
            const userData = {
                name: 'Александр Алексеев',
                picture: avatar_user
            };
            setUserName(formatName(userData.name));
            setUserPicture(userData.picture);
            setIsLoadingActions(false);
        }, 2000);
    }, []);

    function formatName(fullName) {
        const parts = fullName.split(' ');
        if (parts.length > 1) {
            return `${parts[0]} ${parts[1].charAt(0)}.`;
        }
        return fullName; 
    }

    return (
        <div className="user-blocks">

            {isMobile && isAuthorized && !isMenuVisible && (
                <CompanyCount isLoading={isLoadingActions} />
            )}

            {isMobile && isAuthorized && isMenuVisible && (
                <LoggedUser 
                    userName={userName} 
                    userPicture={userPicture} 
                    isLoading={isLoadingActions} 
                />
            )}

            {!isMobile && isAuthorized && (
                <>
                    <CompanyCount isLoading={isLoadingActions} />
                    <LoggedUser userName={userName} userPicture={userPicture} isLoading={isLoadingActions} />
                </>
            )}
        
        </div>
    );
};

export default UserSection;