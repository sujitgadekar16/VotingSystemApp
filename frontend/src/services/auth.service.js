class AuthService {
    constructor() {
        this.token = null;
        this.user = null;
    }

    setToken(token) {
        this.token = token;
    }

    getToken() {
        return this.token;
    }

    setUser(user) {
        this.user = user;
    }

    getUser() {
        return this.user;
    }

    isAuthenticated() {
        return !!this.token;
    }

    logout() {
        this.token = null;
        this.user = null;
    }

    hasRole(role) {
        return this.user && this.user.role === role;
    }

    hasAnyRole(roles) {
        return this.user && roles.includes(this.user.role);
    }
}

export default new AuthService();
