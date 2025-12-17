import React, { Component } from 'react';
import api from '../services/api.service';
import { FaTrash, FaEdit, FaPlus, FaKey } from 'react-icons/fa';
import { ToastContext } from '../context/ToastContext';
import { ConfirmationContext } from '../context/ConfirmationContext';
import { UserContext } from '../context/UserContext';
import '../styles/user-management.scss';

class UserManagementContent extends Component {
    state = {
        users: [],
        showModal: false,
        isEditing: false,
        currentUserId: null,
        newUser: { name: '', email: '', password: '', role: 'EMPLOYEE', phone: '' },
        loading: true,
        showResetPasswordModal: false,
        resetPasswordUserId: null,
        newPasswordInput: ''
    };

    componentDidMount() {
        this.fetchUsers();
    }

    fetchUsers = async () => {
        try {
            const response = await api.get('/users');
            this.setState({ users: response.data.data, loading: false });
        } catch (error) {
            this.props.addToast("Failed to fetch users", "error");
            this.setState({ loading: false });
        }
    };

    handleInputChange = (e) => {
        const { name, value } = e.target;
        this.setState(prevState => ({
            newUser: { ...prevState.newUser, [name]: value }
        }));
    };

    openModal = (user = null) => {
        if (user) {
            this.setState({
                showModal: true,
                isEditing: true,
                currentUserId: user.id,
                newUser: {
                    name: user.name,
                    email: user.email,
                    password: '', // Don't show password
                    role: user.role,
                    phone: user.phone || ''
                }
            });
        } else {
            this.setState({
                showModal: true,
                isEditing: false,
                currentUserId: null,
                newUser: { name: '', email: '', password: '', role: 'EMPLOYEE', phone: '' }
            });
        }
    };

    closeModal = () => {
        this.setState({ showModal: false, isEditing: false, currentUserId: null });
    };

    handleSubmit = async (e) => {
        e.preventDefault();
        const { isEditing, currentUserId, newUser } = this.state;
        const { addToast } = this.props;

        try {
            if (isEditing) {
                await api.put(`/users/${currentUserId}`, newUser);
                addToast("User updated successfully", "success");
            } else {
                await api.post('/users', newUser);
                addToast("User created successfully", "success");
            }
            this.closeModal();
            this.fetchUsers();
        } catch (error) {
            addToast("Operation failed: " + (error.response?.data?.message || error.message), "error");
        }
    };

    deleteUser = async (id) => {
        const { confirm, addToast } = this.props;
        const isConfirmed = await confirm({
            title: 'Delete User',
            message: 'Are you sure you want to delete this user? This action cannot be undone.',
            confirmText: 'Delete',
            isDanger: true
        });

        if (isConfirmed) {
            try {
                await api.delete(`/users/${id}`);
                addToast("User deleted successfully", "success");
                this.fetchUsers();
            } catch (error) {
                addToast("Failed to delete user", "error");
            }
        }
    };

    openResetPasswordModal = (user) => {
        this.setState({ showResetPasswordModal: true, resetPasswordUserId: user.id, newPasswordInput: '' });
    };

    closeResetPasswordModal = () => {
        this.setState({ showResetPasswordModal: false, resetPasswordUserId: null, newPasswordInput: '' });
    };

    handleResetPasswordSubmit = async (e) => {
        e.preventDefault();
        const { resetPasswordUserId, newPasswordInput } = this.state;
        const { addToast } = this.props;

        try {
            await api.post(`/users/${resetPasswordUserId}/reset-password`, { newPassword: newPasswordInput });
            addToast("Password reset successfully", "success");
            this.closeResetPasswordModal();
        } catch (error) {
            addToast("Failed to reset password: " + (error.response?.data?.message || error.message), "error");
        }
    };

    render() {
        const { users, showModal, newUser, loading, isEditing, showResetPasswordModal, newPasswordInput } = this.state;
        const { currentUser } = this.props;

        if (loading) return <div>Loading...</div>;

        return (
            <div className="user-management">
                <div className="page-header">
                    <h2>User Management</h2>
                    <button className="btn-primary" onClick={() => this.openModal()}>
                        <FaPlus /> Add User
                    </button>
                </div>

                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id}>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td><span className={`role-badge ${user.role.toLowerCase()}`}>{user.role}</span></td>
                                <td>
                                    <button className="btn-icon" onClick={() => this.openModal(user)} title="Edit"><FaEdit /></button>
                                    {currentUser && currentUser.role === 'SUPER_ADMIN' && (
                                        <button className="btn-icon" onClick={() => this.openResetPasswordModal(user)} title="Reset Password"><FaKey /></button>
                                    )}
                                    <button className="btn-icon delete" onClick={() => this.deleteUser(user.id)} title="Delete"><FaTrash /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {showResetPasswordModal && (
                    <div className="modal-overlay">
                        <div className="modal">
                            <h3>Reset Password</h3>
                            <p>Enter new password for user.</p>
                            <form onSubmit={this.handleResetPasswordSubmit}>
                                <div className="form-group">
                                    <label>New Password</label>
                                    <input
                                        type="password"
                                        value={newPasswordInput}
                                        onChange={(e) => this.setState({ newPasswordInput: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="modal-actions">
                                    <button type="button" onClick={this.closeResetPasswordModal}>Cancel</button>
                                    <button type="submit" className="btn-primary">Reset Password</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {showModal && (
                    <div className="modal-overlay">
                        <div className="modal">
                            <h3>{isEditing ? 'Edit User' : 'Add User'}</h3>
                            <form onSubmit={this.handleSubmit}>
                                <div className="form-group">
                                    <label>Name</label>
                                    <input name="name" value={newUser.name} onChange={this.handleInputChange} required />
                                </div>
                                <div className="form-group">
                                    <label>Email</label>
                                    <input type="email" name="email" value={newUser.email} onChange={this.handleInputChange} required disabled={isEditing} />
                                </div>
                                {!isEditing && (
                                    <div className="form-group">
                                        <label>Password</label>
                                        <input type="password" name="password" value={newUser.password} onChange={this.handleInputChange} required />
                                    </div>
                                )}
                                <div className="form-group">
                                    <label>Role</label>
                                    <select name="role" value={newUser.role} onChange={this.handleInputChange}>
                                        <option value="EMPLOYEE">Employee</option>
                                        <option value="COMPANY_ADMIN">Company Admin</option>
                                        <option value="SUPER_ADMIN">Super Admin</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Phone</label>
                                    <input name="phone" value={newUser.phone} onChange={this.handleInputChange} />
                                </div>
                                <div className="modal-actions">
                                    <button type="button" onClick={this.closeModal}>Cancel</button>
                                    <button type="submit" className="btn-primary">{isEditing ? 'Update' : 'Create'}</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        );
    }
}

const UserManagement = (props) => (
    <ToastContext.Consumer>
        {({ addToast }) => (
            <ConfirmationContext.Consumer>
                {({ confirm }) => (
                    <UserContext.Consumer>
                        {({ user }) => <UserManagementContent {...props} addToast={addToast} confirm={confirm} currentUser={user} />}
                    </UserContext.Consumer>
                )}
            </ConfirmationContext.Consumer>
        )}
    </ToastContext.Consumer>
);

export default UserManagement;
