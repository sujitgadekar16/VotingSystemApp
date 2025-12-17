import React, { Component, createContext } from 'react';
import AuthService from '../services/auth.service';

export const UserContext = createContext();

export class UserProvider extends Component {
    constructor(props) {
        super(props);
        this.state = {
            user: null,
            isAuthenticated: false,
            loading: true
        };
    }

    componentDidMount() {
        const token = localStorage.getItem('token');
        const user = JSON.parse(localStorage.getItem('user'));

        if (token && user) {
            AuthService.setToken(token);
            AuthService.setUser(user);
            this.setState({ user, isAuthenticated: true, loading: false });
        } else {
            this.setState({ loading: false });
        }
    }

    login = (token, user) => {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        AuthService.setToken(token);
        AuthService.setUser(user);
        this.setState({ user, isAuthenticated: true });
    };

    logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        AuthService.logout();
        this.setState({ user: null, isAuthenticated: false });
    };

    updateUser = (user) => {
        localStorage.setItem('user', JSON.stringify(user));
        AuthService.setUser(user);
        this.setState({ user });
    };

    render() {
        return (
            <UserContext.Provider value={{
                ...this.state,
                login: this.login,
                logout: this.logout,
                updateUser: this.updateUser
            }}>
                {this.props.children}
            </UserContext.Provider>
        );
    }
}
