import React, { Component } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { MenuContext } from '../context/MenuContext';
import '../styles/settings.scss';

class Settings extends Component {
    static contextType = ThemeContext;

    render() {
        const {
            themeName, setThemePreset,
            bgColor, setBgColor,
            textColor, setTextColor,
            primaryColor, setPrimaryColor,
            fontFamily, setFontFamily,
            presets: themePresets
        } = this.context;

        return (
            <MenuContext.Consumer>
                {({ layoutType, setLayoutType, menuStyle, setMenuStyle, presets: menuPresets }) => (
                    <div className="settings-page">
                        <h2>Settings</h2>

                        <div className="settings-section">
                            <h3>Theme Presets</h3>
                            <div className="options-grid">
                                {themePresets.themes.map(t => (
                                    <button
                                        key={t}
                                        className={`option-btn ${themeName === t ? 'active' : ''}`}
                                        onClick={() => setThemePreset(t)}
                                    >
                                        {t}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="settings-section">
                            <h3>Menu Layout</h3>
                            <div className="options-grid">
                                {menuPresets.layouts.map(l => (
                                    <button
                                        key={l}
                                        className={`option-btn ${layoutType === l ? 'active' : ''}`}
                                        onClick={() => setLayoutType(l)}
                                    >
                                        {l}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="settings-section">
                            <h3>Menu Style</h3>
                            <div className="options-grid">
                                {menuPresets.styles.map(s => (
                                    <button
                                        key={s}
                                        className={`option-btn ${menuStyle === s ? 'active' : ''}`}
                                        onClick={() => setMenuStyle(s)}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="settings-section">
                            <h3>Custom Colors</h3>
                            <div className="color-pickers">
                                <div className="picker-group">
                                    <label>Background</label>
                                    <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} />
                                </div>
                                <div className="picker-group">
                                    <label>Text Color</label>
                                    <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} />
                                </div>
                                <div className="picker-group">
                                    <label>Primary Color</label>
                                    <input type="color" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} />
                                </div>
                            </div>
                        </div>

                        <div className="settings-section">
                            <h3>Font Family</h3>
                            <div className="options-grid">
                                {themePresets.fontFamilies.map(f => (
                                    <button
                                        key={f}
                                        className={`option-btn ${fontFamily === f ? 'active' : ''}`}
                                        style={{ fontFamily: f }}
                                        onClick={() => setFontFamily(f)}
                                    >
                                        {f}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </MenuContext.Consumer>
        );
    }
}

export default Settings;
