import React, { Component } from 'react';
import { Navigate } from 'react-router-dom';
import api from '../services/api.service';
import { UserContext } from '../context/UserContext';
import { ToastContext } from '../context/ToastContext';
import withRouter from '../utils/withRouter';
import '../styles/login.scss';

class LoginContent extends Component {
    static contextType = UserContext;

    constructor(props) {
        super(props);
        this.state = {
            email: '',
            password: '',
            error: null,
            loading: false
        };
    }

    handleInputChange = (e) => {
        this.setState({ [e.target.name]: e.target.value });
    };

    handleSubmit = async (e) => {
        e.preventDefault();
        this.setState({ loading: true, error: null });
        const { email, password } = this.state;
        const { addToast } = this.props; // Injected via Consumer wrapper

        try {
            const response = await api.post('/auth/login', { email, password });
            const { accessToken, user } = response.data.data;

            this.context.login(accessToken, user);
            addToast("Login successful!", "success");

        } catch (error) {
            this.setState({ loading: false, error: "Invalid credentials" });
            addToast("Login failed. Please check your credentials.", "error");
        }
    };

    render() {
        const { isAuthenticated } = this.context;
        const { email, password, error, loading } = this.state;

        if (isAuthenticated) {
            return <Navigate to="/dashboard" replace />;
        }

        return (
            <div className="login-container">
                <div className="login-card">
                    <h2>Welcome Back</h2>
                    <p className="subtitle">Sign in to continue to Voting System</p>

                    {error && <div className="error-message">{error}</div>}

                    <form onSubmit={this.handleSubmit}>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={email}
                                onChange={this.handleInputChange}
                                required
                                placeholder="Enter your email"
                            />
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <input
                                type="password"
                                name="password"
                                value={password}
                                onChange={this.handleInputChange}
                                required
                                placeholder="Enter your password"
                            />
                        </div>

                        <button type="submit" className="login-btn" disabled={loading}>
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>
                </div>
            </div>
        );
    }
}

// Wrapper to inject ToastContext
const Login = (props) => (
    <ToastContext.Consumer>
        {({ addToast }) => <LoginContent {...props} addToast={addToast} />}
    </ToastContext.Consumer>
);

export default withRouter(Login);
