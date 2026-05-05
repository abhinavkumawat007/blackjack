import decode from 'jwt-decode';

class AuthService {
  getToken() {
    return localStorage.getItem('id_token');
  }

  loggedIn() {
    const token = this.getToken();
    if (!token) return false;

    try {
      const { exp } = decode(token);
      return exp ? exp * 1000 > Date.now() : false;
    } catch {
      return false;
    }
  }

  getProfile() {
    const token = this.getToken();
    if (!token) return null;
    try {
      return decode(token);
    } catch {
      return null;
    }
  }

  login(token) {
    localStorage.setItem('id_token', token);
    window.location.assign('/');
  }

  logout() {
    localStorage.removeItem('id_token');
    window.location.assign('/');
  }
}

export default new AuthService();
