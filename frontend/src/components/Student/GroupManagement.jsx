import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../utils/api';
import Navbar from '../Navbar';

export default function GroupManagement() {
  const [groups, setGroups] = useState([]);
  const [groupName, setGroupName] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchGroups();
  }, []);

  const fetchGroups = async () => {
    try {
      const { data } = await API.get('/groups');
      setGroups(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateGroup = async (e) => {
    e.preventDefault();
    try {
      await API.post('/groups/create', { name: groupName });
      setGroupName('');
      fetchGroups();
      alert('Group created successfully!');
    } catch (err) {
      alert(err.response?.data?.msg || 'Failed to create group');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <button 
          onClick={() => navigate('/student/dashboard')}
          className="mb-4 text-blue-600 hover:underline"
        >
          ← Back to Dashboard
        </button>

        <h1 className="text-3xl font-bold text-gray-800 mb-6">Group Management</h1>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-700 mb-4">Create New Group</h2>
          <form onSubmit={handleCreateGroup} className="flex gap-4">
            <input
              type="text"
              placeholder="Group Name"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              required
            />
            <button 
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Create
            </button>
          </form>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-700 mb-4">My Groups</h2>
          {groups.length === 0 ? (
            <p className="text-gray-500">No groups yet.</p>
          ) : (
            <div className="grid gap-3">
              {groups.map(group => (
                <div key={group.id} className="border border-gray-200 rounded p-4">
                  <h3 className="font-semibold text-gray-800">{group.name}</h3>
                  <p className="text-sm text-gray-500">ID: {group.id}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
