import React, { Component } from 'react';
import { UserContext } from '../../context/UserContext';
import { ConfirmationContext } from '../../context/ConfirmationContext';
import { FaSignOutAlt } from 'react-icons/fa';
import ProfileModal from '../common/ProfileModal';
import '../../styles/layout.scss';

class HeaderContent extends Component {
    static contextType = UserContext;

    state = {
        showProfileModal: false
    };

    toggleProfileModal = () => {
        this.setState(prevState => ({ showProfileModal: !prevState.showProfileModal }));
    };

    handleLogout = async () => {
        const { confirm } = this.props;
        const { logout } = this.context;

        const isConfirmed = await confirm({
            title: 'Confirm Logout',
            message: 'Are you sure you want to log out?',
            confirmText: 'Logout',
            isDanger: true
        });

        if (isConfirmed) {
            logout();
        }
    };

    render() {
        const { user } = this.context;
        const { showProfileModal } = this.state;

        return (
            <header className="app-header">
                <div className="logo">Voting System</div>

                <div className="user-actions">
                    {user && (
                        <div className="profile-avatar" onClick={this.toggleProfileModal} title="Edit Profile">
                            {user.profilePicture ? (
                                <img src={user.profilePicture} alt="Profile" key={user.profilePicture} />
                            ) : (
                                <div className="avatar-placeholder">
                                    {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                                </div>
                            )}
                        </div>
                    )}

                    <button className="action-btn logout" onClick={this.handleLogout} title="Logout">
                        <FaSignOutAlt />
                    </button>
                </div>

                {showProfileModal && (
                    <ProfileModal onClose={this.toggleProfileModal} />
                )}
            </header>
        );
    }
}

const Header = (props) => (
    <ConfirmationContext.Consumer>
        {({ confirm }) => <HeaderContent {...props} confirm={confirm} />}
    </ConfirmationContext.Consumer>
);

export default Header;
