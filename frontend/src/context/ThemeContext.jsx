import React, { Component, createContext, useContext } from 'react';

export const ThemeContext = createContext();

export const THEME_PRESETS = {
    light: { bg: '#ffffff', text: '#333333', primary: '#3498db' },
    dark: { bg: '#1a1a1a', text: '#eeeeee', primary: '#3498db' },
    blue: { bg: '#e3f2fd', text: '#0d47a1', primary: '#1565c0' },
    green: { bg: '#e8f5e9', text: '#1b5e20', primary: '#2e7d32' },
    purple: { bg: '#f3e5f5', text: '#4a148c', primary: '#7b1fa2' },
    anime1: { bg: '#fff0f5', text: '#880e4f', primary: '#ec407a' }, // Pinkish
    anime2: { bg: '#263238', text: '#eceff1', primary: '#00bcd4' }  // Cyberpunk
};

export const MENU_LAYOUTS = ['vertical', 'horizontal', 'collapsed'];
export const FONT_FAMILIES = ['Inter', 'Roboto', 'Open Sans', 'Lato', 'Montserrat'];

export class ThemeProvider extends Component {
    constructor(props) {
        super(props);
        this.state = {
            themeName: 'light',
            bgColor: '#ffffff',
            textColor: '#333333',
            primaryColor: '#3498db',
            menuLayout: 'vertical',
            fontFamily: 'Inter',
        };
    }

    componentDidMount() {
        this.applyTheme();
    }

    componentDidUpdate(prevProps, prevState) {
        if (
            prevState.bgColor !== this.state.bgColor ||
            prevState.textColor !== this.state.textColor ||
            prevState.primaryColor !== this.state.primaryColor ||
            prevState.fontFamily !== this.state.fontFamily
        ) {
            this.applyTheme();
        }
    }

    applyTheme = () => {
        const { bgColor, textColor, primaryColor, fontFamily } = this.state;
        const root = document.documentElement;

        root.style.setProperty('--bg', bgColor);
        root.style.setProperty('--text', textColor);
        root.style.setProperty('--primary', primaryColor);
        root.style.setProperty('--font-family', fontFamily);

        // Derived colors for sidebar/header if needed, or use same
        // For now, let's make header/sidebar adapt slightly or use primary/bg
        root.style.setProperty('--header-bg', this.lightenDarkenColor(bgColor, -10));
        root.style.setProperty('--sidebar-bg', this.lightenDarkenColor(bgColor, -5));
    };

    // Utility to darken/lighten hex color
    lightenDarkenColor(col, amt) {
        let usePound = false;
        if (col[0] === "#") {
            col = col.slice(1);
            usePound = true;
        }
        let num = parseInt(col, 16);
        let r = (num >> 16) + amt;
        if (r > 255) r = 255; else if (r < 0) r = 0;
        let b = ((num >> 8) & 0x00FF) + amt;
        if (b > 255) b = 255; else if (b < 0) b = 0;
        let g = (num & 0x0000FF) + amt;
        if (g > 255) g = 255; else if (g < 0) g = 0;
        return (usePound ? "#" : "") + (g | (b << 8) | (r << 16)).toString(16).padStart(6, '0');
    }

    getContrastColor = (hexColor) => {
        // Convert hex to RGB
        const r = parseInt(hexColor.substr(1, 2), 16);
        const g = parseInt(hexColor.substr(3, 2), 16);
        const b = parseInt(hexColor.substr(5, 2), 16);

        // Calculate YIQ brightness
        const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
        return (yiq >= 128) ? '#000000' : '#ffffff';
    };

    setThemePreset = (presetName) => {
        const preset = THEME_PRESETS[presetName];
        if (preset) {
            this.setState({
                themeName: presetName,
                bgColor: preset.bg,
                textColor: preset.text,
                primaryColor: preset.primary
            });
        }
    };

    setBgColor = (color) => {
        // Auto-compute text color based on contrast
        const contrastText = this.getContrastColor(color);
        this.setState({
            bgColor: color,
            textColor: contrastText,
            themeName: 'custom'
        });
    };

    setTextColor = (color) => {
        this.setState({ textColor: color, themeName: 'custom' });
    };

    setPrimaryColor = (color) => {
        this.setState({ primaryColor: color, themeName: 'custom' });
    };

    setMenuLayout = (layout) => this.setState({ menuLayout: layout });
    setFontFamily = (family) => this.setState({ fontFamily: family });

    render() {
        return (
            <ThemeContext.Provider value={{
                ...this.state,
                setThemePreset: this.setThemePreset,
                setBgColor: this.setBgColor,
                setTextColor: this.setTextColor,
                setPrimaryColor: this.setPrimaryColor,
                setMenuLayout: this.setMenuLayout,
                setFontFamily: this.setFontFamily,
                presets: {
                    themes: Object.keys(THEME_PRESETS),
                    menuLayouts: MENU_LAYOUTS,
                    fontFamilies: FONT_FAMILIES
                }
            }}>
                {this.props.children}
            </ThemeContext.Provider>
        );
    }
}
