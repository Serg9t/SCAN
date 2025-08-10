import { useAuth } from '../../../context/AuthContext';
import './LoggedUser.css';
import loading_icon from '../../../assets/loading_icon.svg';

const LoggedUser = ({ userName, userPicture, isLoading }) => {
    const { setIsAuthorized } = useAuth();

    const handleLogout = () => {
        setIsAuthorized(false);
        localStorage.removeItem('accessToken');
        localStorage.removeItem('tokenExpire'); 
    };

    return (
        <div className="user-info">
            <div className="user-details">
                <div className="user-name">{userName}</div>
                
                <a href="#" className="logout-link" onClick={handleLogout}>Выйти</a>
            </div>
            {isLoading ? (
                <img src={loading_icon} alt="Loading" className="loading-icon" />
            ) : (
                <img src={userPicture} alt="User" className="user-picture" />
            )}
        </div>
    );
};

export default LoggedUser;