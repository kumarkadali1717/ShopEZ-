import React, { useEffect, useState } from 'react';
import { getProfile, updateProfile } from '../services/authService';

const Profile = () => {
  const [form, setForm] = useState({ name: '', address: '', phone: '', password: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    getProfile().then((data) => setForm({ name: data.name, address: data.address || '', phone: data.phone || '', password: '' }));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateProfile(form);
      setMessage('Profile updated successfully!');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Update failed');
    }
  };

  return (
    <div className="container py-4" style={{ maxWidth: '460px' }}>
      <h3 className="mb-4">My Profile</h3>
      {message && <div className="alert alert-info">{message}</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input name="name" className="form-control" value={form.name} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label className="form-label">Address</label>
          <input name="address" className="form-control" value={form.address} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label className="form-label">Phone</label>
          <input name="phone" className="form-control" value={form.phone} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label className="form-label">New Password (optional)</label>
          <input type="password" name="password" className="form-control" value={form.password} onChange={handleChange} />
        </div>
        <button type="submit" className="btn btn-primary w-100">Update Profile</button>
      </form>
    </div>
  );
};

export default Profile;
