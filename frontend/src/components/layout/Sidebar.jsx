import React, { Component } from 'react';
import { NavLink } from 'react-router-dom';
import { UserContext } from '../../context/UserContext';
import { MenuContext } from '../../context/MenuContext';
import { FaHome, FaUsers, FaPoll, FaVoteYea, FaChartBar, FaCog } from 'react-icons/fa';
import '../../styles/sidebar.scss';

class Sidebar extends Component {
    static contextType = UserContext;

    render() {
        const { user } = this.context;
        const role = user?.role;

        return (
            <MenuContext.Consumer>
                {({ layoutType, menuStyle }) => (
                    <aside className={`app-sidebar ${layoutType} ${menuStyle}`}>
                        <nav>
                            <ul>
                                <li>
                                    <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>
                                        <FaHome className="icon" /> <span className="label">Dashboard</span>
                                    </NavLink>
                                </li>

                                {(role === 'SUPER_ADMIN' || role === 'COMPANY_ADMIN') && (
                                    <li>
                                        <NavLink to="/users" className={({ isActive }) => isActive ? 'active' : ''}>
                                            <FaUsers className="icon" /> <span className="label">Users</span>
                                        </NavLink>
                                    </li>
                                )}

                                <li>
                                    <NavLink to="/polls" className={({ isActive }) => isActive ? 'active' : ''}>
                                        <FaPoll className="icon" /> <span className="label">Polls</span>
                                    </NavLink>
                                </li>

                                <li>
                                    <NavLink to="/vote" className={({ isActive }) => isActive ? 'active' : ''}>
                                        <FaVoteYea className="icon" /> <span className="label">Vote</span>
                                    </NavLink>
                                </li>

                                <li>
                                    <NavLink to="/results" className={({ isActive }) => isActive ? 'active' : ''}>
                                        <FaChartBar className="icon" /> <span className="label">Results</span>
                                    </NavLink>
                                </li>

                                <li>
                                    <NavLink to="/settings" className={({ isActive }) => isActive ? 'active' : ''}>
                                        <FaCog className="icon" /> <span className="label">Settings</span>
                                    </NavLink>
                                </li>
                            </ul>
                        </nav>
                    </aside>
                )}
            </MenuContext.Consumer>
        );
    }
}

export default Sidebar;
