import React, { Component, createContext } from 'react';

export const MenuContext = createContext();

export const MENU_STYLES = [
    'classic', 'modern', 'minimal', 'glass', 'rounded',
    'floating', 'neon', 'retro', 'gradient', 'outline'
];

export const MENU_LAYOUTS = ['vertical', 'horizontal', 'collapsed'];

export class MenuProvider extends Component {
    constructor(props) {
        super(props);
        this.state = {
            layoutType: 'vertical', // vertical, horizontal, collapsed
            menuStyle: 'classic',   // one of MENU_STYLES
        };
    }

    setLayoutType = (type) => this.setState({ layoutType: type });
    setMenuStyle = (style) => this.setState({ menuStyle: style });

    render() {
        return (
            <MenuContext.Provider value={{
                ...this.state,
                setLayoutType: this.setLayoutType,
                setMenuStyle: this.setMenuStyle,
                presets: {
                    layouts: MENU_LAYOUTS,
                    styles: MENU_STYLES
                }
            }}>
                {this.props.children}
            </MenuContext.Provider>
        );
    }
}
