import { useState } from 'react';

function Register({ users, setUsers }: any) {
    const [username, setUsername] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleRegister = (event) => {
        event.preventDefault();

        if (!username.trim() || !name.trim() || !email.trim() || !password.trim())
        {
            alert("Please fill in all fields");
            return;
        }

        const newUser = {username,name,email, password};
        setUsers([...users, newUser]);
        alert("Registration successful");

        setUsername('');
        setName('');
        setEmail('');
        setPassword('');
    };

    return (
        <div>
            <h1>Registration Form</h1>
            <form onSubmit={handleRegister}>
                <div>
                    <label>Username: </label>
                    <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter Username" />
                </div>
                <br />
                <div>
                    <label>Name: </label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your Name" />
                </div>
                <br />
                <div>
                    <label>Email: </label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter Email" />
                </div>
                <br />
                <div>
                    <label>Password: </label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter Password" />
                </div>
                <br />
                <button type="submit">  Register </button>
            </form>
            <br/>

            <h2>Registered Users</h2>

            {users.length === 0 ?
            (
                <p>No registered users yet.</p>
            ) :
            (
                <ul>
                    {users.map((user, index) => (
                        <li key={index}>
                            {user.username} - {user.name} - {user.email}
                        </li>
                    ))}
                </ul>
            )}
                    <hr />

        </div>
    );

}

export default Register;


