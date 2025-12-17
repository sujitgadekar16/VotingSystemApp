import React, { Component, createContext } from 'react';
import '../styles/toast.scss';

export const ConfirmationContext = createContext();

export class ConfirmationProvider extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isOpen: false,
            title: '',
            message: '',
            confirmText: 'Confirm',
            cancelText: 'Cancel',
            isDanger: false,
            resolve: null
        };
    }

    confirm = ({ title, message, confirmText = 'Confirm', cancelText = 'Cancel', isDanger = false }) => {
        return new Promise((resolve) => {
            this.setState({
                isOpen: true,
                title,
                message,
                confirmText,
                cancelText,
                isDanger,
                resolve
            });
        });
    };

    handleConfirm = () => {
        if (this.state.resolve) {
            this.state.resolve(true);
        }
        this.setState({ isOpen: false, resolve: null });
    };

    handleCancel = () => {
        if (this.state.resolve) {
            this.state.resolve(false);
        }
        this.setState({ isOpen: false, resolve: null });
    };

    render() {
        const { isOpen, title, message, confirmText, cancelText, isDanger } = this.state;

        return (
            <ConfirmationContext.Provider value={{ confirm: this.confirm }}>
                {this.props.children}

                {isOpen && (
                    <div className="confirmation-overlay">
                        <div className="confirmation-modal">
                            <h3>{title}</h3>
                            <p>{message}</p>
                            <div className="actions">
                                <button className="cancel" onClick={this.handleCancel}>
                                    {cancelText}
                                </button>
                                <button
                                    className={`confirm ${isDanger ? 'danger' : ''}`}
                                    onClick={this.handleConfirm}
                                >
                                    {confirmText}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </ConfirmationContext.Provider>
        );
    }
}
