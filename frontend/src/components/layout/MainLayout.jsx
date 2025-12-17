import React, { Component } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Sidebar from './Sidebar';
import { ThemeContext } from '../../context/ThemeContext';
import '../../styles/layout.scss';

import { MenuContext } from '../../context/MenuContext';

class MainLayout extends Component {
    render() {
        return (
            <ThemeContext.Consumer>
                {({ theme, fontFamily, fontColor }) => (
                    <MenuContext.Consumer>
                        {({ layoutType }) => (
                            <div className={`app-container ${theme}`} style={{ fontFamily, color: fontColor }}>
                                <Header />
                                <div className={`main-content-wrapper ${layoutType}`}>
                                    <Sidebar />
                                    <main className="content-area">
                                        <Outlet />
                                    </main>
                                </div>
                                <Footer />
                            </div>
                        )}
                    </MenuContext.Consumer>
                )}
            </ThemeContext.Consumer>
        );
    }
}

export default MainLayout;
