import './UserAuthForm.css'


const UserAuthForm = ({ handleLogin, username, handleUsernameChange, usernameError, password, handlePasswordChange, passwordError }) => {
    return (
        <form onSubmit={handleLogin}>
            <div className="input">
                <label htmlFor="username">Логин или номер телефона:</label>
                <input
                    type="text"
                    id="username"
                    name="username"
                    value={username}
                    onChange={handleUsernameChange}
                    required
                    style={{ borderColor: usernameError ? 'red' : '' }}
                />
                {usernameError && <div className="auth-form-error">Введите корректные данные</div>}
            </div>

            <div className="input">
                <label htmlFor="password">Пароль:</label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    value={password}
                    onChange={handlePasswordChange}
                    autoComplete="current-password"
                    required
                    style={{ borderColor: passwordError ? 'red' : '' }}
                />
                {passwordError && <div className="auth-form-error">Введите правильный пароль</div>}
            </div>

            <div className="auth-button-div">
                <button className="button auth-button" type="submit" disabled={!username || !password}>Войти</button>
            </div>

            <a href="#" className="reset-password">Восстановить пароль</a>

        </form>
    )
}

export default UserAuthForm