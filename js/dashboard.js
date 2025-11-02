document.addEventListener('alpine:init', () => {
    Alpine.data('dashboardComponent', () => ({
        user: null,

        init() {
            this.user = window.getCurrentUser();
            if (!this.user) {
                // Kalau belum login, redirect ke login
                window.location.href = "index.html";
            }
        },

        signOut() {
            if (confirm("Apakah Anda yakin ingin logout?")) {
                window.logout();
                window.location.href = "index.html";
            }
        },

        getGreeting() {
            const hour = new Date().getHours();
            if (hour < 12) return "Selamat Pagi";
            if (hour < 18) return "Selamat Siang";
            return "Selamat Sore";
        }
    }));
});
