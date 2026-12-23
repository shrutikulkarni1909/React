import { useState } from 'react';

function Login({ users }: { users: any[] }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (event) => {
        event.preventDefault();
        for (let i = 0; i < users.length; i++) {
            if (users[i].username === username && users[i].password === password) {
                alert("Login Successful!");
                return;
            }
            else{
                alert("Incorrect username or password");
            }
        }
    };

    return (
        <div>
            <h1>Login Form</h1>
            <form onSubmit={handleLogin}>
                <div>
                    <label>Username: </label>
                    <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter username" />
                </div>
                <br />
                <div>
                    <label>Password: </label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" />
                </div>
                <br />
                <button type="submit">  Login </button>
            </form>
        </div>
    );
}

export default Login;