import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../../context/AuthContext';

import './AuthPage.css';

import authorization_icon_facebook from "../../assets/authorization_icon_facebook.svg";
import authorization_icon_google from "../../assets/authorization_icon_google.svg";
import authorization_icon_lock from "../../assets/authorization_icon_lock.svg";
import authorization_icon_yandex from "../../assets/authorization_icon_yandex.svg";
import authorization_large_picture from "../../assets/authorization_large_picture.svg";
import UserAuthForm from '../../components/UserAuthForm/UserAuthForm';
import { login } from '../../api/api';

const AuthPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [usernameError, setUsernameError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);
    const navigate = useNavigate();
    const { isAuthorized, setIsAuthorized } = useAuth();

    useEffect(() => {
        if (isAuthorized) {
            navigate('/');
        }
    }, [isAuthorized, navigate]);

    const handleLogin = async (event) => {
        event.preventDefault();

        try {
            const response = await login(username, password);

            const data = await response.json();
            console.log(data)
            if (response.ok) {
                localStorage.setItem('accessToken', data.accessToken);
                localStorage.setItem('tokenExpire', data.expire);
                setIsAuthorized(true);
                navigate('/');
            } else {
                throw new Error(data.message || 'Ошибка при входе');
            }
        } catch (error) {
            console.error('Ошибка аутентификации:', error);
            setUsernameError(true);
            setPasswordError(true);
        }
    };

    const handleUsernameChange = (e) => {
        const input = e.target.value;
        setUsername(input);
        setUsernameError(false)
    };

    const handlePasswordChange = (e) => {
        const input = e.target.value;
        setPassword(input);
        setPasswordError(false)
    };

    return (
        <div className="auth-content">
            <div className="text-and-picture">
                <h1 className="h1-auth-page">Для оформления подписки <br />на тариф, необходимо <br />авторизоваться.</h1>
                <img className="auth-large-image-desktop" src={authorization_large_picture} alt="People with key image" />
            </div>


            <div className="auth-block">
                <img className="auth-icon-lock" src={authorization_icon_lock} alt="Key image" />
                <div className="auth-form">
                    <div className="tabs">
                        <div className="tab active">Войти</div>
                        <div className="tab"><a className="inactive" href="#">Зарегистрироваться</a></div>
                    </div>

                    <UserAuthForm
                        handleLogin={handleLogin}
                        username={username}
                        handleUsernameChange={handleUsernameChange}
                        usernameError={usernameError}
                        password={password}
                        handlePasswordChange={handlePasswordChange}
                        passwordError={passwordError}
                    />

                    <div className="auth-social-media">
                        <p className="enter-with">Войти через:</p>
                        <div className="social-buttons">
                            <button><img src={authorization_icon_google} alt="Google" /></button>
                            <button><img src={authorization_icon_facebook} alt="Facebook" /></button>
                            <button><img src={authorization_icon_yandex} alt="Yandex" /></button>
                        </div>
                    </div>
                </div>
            </div>
            <img className="auth-large-image-mobile" src={authorization_large_picture} alt="People with key image" />
        </div>
    )
}

export default AuthPage;