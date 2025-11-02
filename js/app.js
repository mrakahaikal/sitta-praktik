document.addEventListener("alpine:init", () => {
   Alpine.data('usersComponent', () => ({
      users: window.usersData,
   }));

   // Logika autentikasi
   Alpine.data('authComponent', () => ({
      email: '',
      password: '',

      signIn() {
         if (window.login(this.email, this.password)) {
            window.location.href = "dashboard.html";
         } else {
            alert("Email atau password salah!");
         }
      },
   }));
});