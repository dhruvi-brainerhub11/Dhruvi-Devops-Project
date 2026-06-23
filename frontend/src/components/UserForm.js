import React, { useState } from 'react';
import { createUser, getUser } from '../services/api';

function UserForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [userId, setUserId] = useState('');
  const [userData, setUserData] = useState(null);

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      const user = await createUser({ name, email });
      alert(`User created: ${user._id}`);
      setName('');
      setEmail('');
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  const handleGetUser = async () => {
    try {
      const user = await getUser(userId);
      setUserData(user);
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2>User Management</h2>
      
      <form onSubmit={handleCreateUser} style={{ marginBottom: '20px' }}>
        <h3>Create User</h3>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ display: 'block', margin: '10px 0', padding: '8px', width: '100%' }}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ display: 'block', margin: '10px 0', padding: '8px', width: '100%' }}
        />
        <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>
          Create User
        </button>
      </form>

      <div>
        <h3>Get User</h3>
        <input
          type="text"
          placeholder="User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          style={{ padding: '8px', width: '70%' }}
        />
        <button onClick={handleGetUser} style={{ padding: '8px 20px', marginLeft: '10px', cursor: 'pointer', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}>
          Get User
        </button>
        
        {userData && (
          <div style={{ marginTop: '10px', padding: '10px', background: '#f0f0f0', borderRadius: '5px' }}>
            <p><strong>ID:</strong> {userData._id}</p>
            <p><strong>Name:</strong> {userData.name}</p>
            <p><strong>Email:</strong> {userData.email}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default UserForm;
