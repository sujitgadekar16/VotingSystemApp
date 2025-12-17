import React, { Component } from 'react';
import { ThemeContext } from '../../context/ThemeContext';
import '../../styles/layout.scss';

class Footer extends Component {
    render() {
        return (
            <ThemeContext.Consumer>
                {({ theme }) => (
                    <footer className={`app-footer ${theme}`}>
                        <p>&copy; 2025 Voting System. All rights reserved.</p>
                    </footer>
                )}
            </ThemeContext.Consumer>
        );
    }
}

export default Footer;
