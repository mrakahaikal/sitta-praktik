window.login = (email, password) => {
    const user = window.usersData.find(
        u => u.email === email && u.password === password
    );

    if (user) {
        localStorage.setItem('authUser', JSON.stringify(user));
        return true;
    }

    return false;
};

window.signUp = (user) => {
    localStorage.setItem('authUser', JSON.stringify(user));
    return true;
};

window.getCurrentUser = () => {
    const user = localStorage.getItem("authUser");
    return user ? JSON.parse(user) : null;
};

window.logout = () => {
    localStorage.removeItem("authUser");
};
