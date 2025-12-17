import React, { Component } from 'react';
import api from '../../services/api.service';
import { UserContext } from '../../context/UserContext';
import { ToastContext } from '../../context/ToastContext';
import { FaTimes, FaCamera, FaKey } from 'react-icons/fa';
import '../../styles/user-management.scss';

class ProfileModalContent extends Component {
    static contextType = UserContext;

    constructor(props) {
        super(props);
        this.state = {
            name: '',
            phone: '',
            profilePicture: '',
            loading: false,
            showPasswordForm: false,
            oldPassword: '',
            newPassword: '',
            confirmPassword: ''
        };
    }

    componentDidMount() {
        const { user } = this.context;
        if (user) {
            this.setState({
                name: user.name || '',
                phone: user.phone || '',
                profilePicture: user.profilePicture || ''
            });
        }
    }

    handleInputChange = (e) => {
        this.setState({ [e.target.name]: e.target.value });
    };

    handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                this.setState({ profilePicture: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    handleSubmit = async (e) => {
        e.preventDefault();
        this.setState({ loading: true });
        const { user, updateUser } = this.context;
        const { addToast, onClose } = this.props;
        const { name, phone, profilePicture } = this.state;

        try {
            const response = await api.put(`/users/${user.id}`, {
                name,
                phone,
                profilePicture
            });

            updateUser(response.data.data);
            addToast("Profile updated successfully!", "success");
            onClose();

        } catch (error) {
            this.setState({ loading: false });
            addToast(error.response?.data?.message || "Failed to update profile", "error");
        }
    };

    handlePasswordChange = async (e) => {
        e.preventDefault();
        const { oldPassword, newPassword, confirmPassword } = this.state;
        const { addToast } = this.props;

        if (newPassword !== confirmPassword) {
            addToast("New passwords do not match", "error");
            return;
        }

        this.setState({ loading: true });

        try {
            await api.post('/auth/change-password', {
                oldPassword,
                newPassword
            });
            addToast("Password changed successfully!", "success");
            this.setState({
                showPasswordForm: false,
                oldPassword: '',
                newPassword: '',
                confirmPassword: '',
                loading: false
            });
        } catch (error) {
            this.setState({ loading: false });
            addToast(error.response?.data?.message || "Failed to change password", "error");
        }
    };

    togglePasswordForm = () => {
        this.setState(prevState => ({ showPasswordForm: !prevState.showPasswordForm }));
    };

    render() {
        const { onClose } = this.props;
        const { name, phone, profilePicture, loading, showPasswordForm, oldPassword, newPassword, confirmPassword } = this.state;

        return (
            <div className="modal-overlay">
                <div className="modal profile-modal">
                    <div className="modal-header">
                        <h3>{showPasswordForm ? 'Change Password' : 'Edit Profile'}</h3>
                        <button className="close-btn" onClick={onClose}><FaTimes /></button>
                    </div>

                    {!showPasswordForm ? (
                        <form onSubmit={this.handleSubmit}>
                            <div className="profile-pic-section">
                                <div className="avatar-preview">
                                    {profilePicture ? (
                                        <img src={profilePicture} alt="Profile" />
                                    ) : (
                                        <div className="placeholder">{name.charAt(0)}</div>
                                    )}
                                </div>
                                <label className="upload-btn">
                                    <FaCamera /> Change Photo
                                    <input type="file" accept="image/*" onChange={this.handleFileChange} hidden />
                                </label>
                            </div>

                            <div className="form-group">
                                <label>Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={name}
                                    onChange={this.handleInputChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Phone</label>
                                <input
                                    type="text"
                                    name="phone"
                                    value={phone}
                                    onChange={this.handleInputChange}
                                />
                            </div>

                            <div className="modal-actions">
                                <button type="button" className="btn-text" onClick={this.togglePasswordForm}>
                                    <FaKey /> Change Password
                                </button>
                                <div className="spacer" style={{ flex: 1 }}></div>
                                <button type="button" onClick={onClose} disabled={loading}>Cancel</button>
                                <button type="submit" className="btn-primary" disabled={loading}>
                                    {loading ? 'Saving...' : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    ) : (
                        <form onSubmit={this.handlePasswordChange}>
                            <div className="form-group">
                                <label>Current Password</label>
                                <input
                                    type="password"
                                    name="oldPassword"
                                    value={oldPassword}
                                    onChange={this.handleInputChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>New Password</label>
                                <input
                                    type="password"
                                    name="newPassword"
                                    value={newPassword}
                                    onChange={this.handleInputChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Confirm New Password</label>
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    value={confirmPassword}
                                    onChange={this.handleInputChange}
                                    required
                                />
                            </div>

                            <div className="modal-actions">
                                <button type="button" onClick={this.togglePasswordForm} disabled={loading}>Back to Profile</button>
                                <button type="submit" className="btn-primary" disabled={loading}>
                                    {loading ? 'Updating...' : 'Update Password'}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        );
    }
}

const ProfileModal = (props) => (
    <ToastContext.Consumer>
        {({ addToast }) => <ProfileModalContent {...props} addToast={addToast} />}
    </ToastContext.Consumer>
);

export default ProfileModal;
