import React, { Component, createContext } from 'react';
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaTimes } from 'react-icons/fa';
import '../styles/toast.scss';

export const ToastContext = createContext();

export class ToastProvider extends Component {
    constructor(props) {
        super(props);
        this.state = {
            toasts: []
        };
    }

    addToast = (message, type = 'info') => {
        const id = Date.now();
        const newToast = { id, message, type };
        this.setState(prevState => ({
            toasts: [...prevState.toasts, newToast]
        }));

        // Auto remove after 3 seconds
        setTimeout(() => {
            this.removeToast(id);
        }, 3000);
    };

    removeToast = (id) => {
        this.setState(prevState => ({
            toasts: prevState.toasts.filter(t => t.id !== id)
        }));
    };

    render() {
        return (
            <ToastContext.Provider value={{ addToast: this.addToast }}>
                {this.props.children}

                <div className="toast-container">
                    {this.state.toasts.map(toast => (
                        <div key={toast.id} className={`toast ${toast.type}`}>
                            <div className="content">
                                {toast.type === 'success' && <FaCheckCircle className="icon" />}
                                {toast.type === 'error' && <FaExclamationCircle className="icon" />}
                                {toast.type === 'info' && <FaInfoCircle className="icon" />}
                                <span>{toast.message}</span>
                            </div>
                            <button className="close-btn" onClick={() => this.removeToast(toast.id)}>
                                <FaTimes />
                            </button>
                        </div>
                    ))}
                </div>
            </ToastContext.Provider>
        );
    }
}
