import React, { Component } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import { ThemeProvider } from './context/ThemeContext';
import { MenuProvider } from './context/MenuContext';
import { ToastProvider } from './context/ToastContext';
import { ConfirmationProvider } from './context/ConfirmationContext';
import MainLayout from './components/layout/MainLayout';
import ProtectedRoute from './components/common/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import UserManagement from './pages/UserManagement';
import PollManagement from './pages/PollManagement';
import Voting from './pages/Voting';
import Results from './pages/Results';
import Settings from './pages/Settings';

class App extends Component {
    render() {
        return (
            <UserProvider>
                <ThemeProvider>
                    <MenuProvider>
                        <ToastProvider>
                            <ConfirmationProvider>
                                <Router>
                                    <Routes>
                                        <Route path="/login" element={<Login />} />

                                        <Route path="/" element={<ProtectedRoute />}>
                                            <Route element={<MainLayout />}>
                                                <Route index element={<Navigate to="/dashboard" replace />} />
                                                <Route path="dashboard" element={<Dashboard />} />

                                                <Route element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'COMPANY_ADMIN']} />}>
                                                    <Route path="users" element={<UserManagement />} />
                                                </Route>

                                                <Route path="polls" element={<PollManagement />} />
                                                <Route path="vote" element={<Voting />} />
                                                <Route path="results" element={<Results />} />
                                                <Route path="settings" element={<Settings />} />
                                            </Route>
                                        </Route>

                                        <Route path="*" element={<Navigate to="/login" replace />} />
                                    </Routes>
                                </Router>
                            </ConfirmationProvider>
                        </ToastProvider>
                    </MenuProvider>
                </ThemeProvider>
            </UserProvider>
        );
    }
}

export default App;
