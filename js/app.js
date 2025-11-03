document.addEventListener("alpine:init", () => {
   Alpine.data('usersComponent', () => ({
      users: window.usersData,
   }));

   // Logika autentikasi
   Alpine.data('authComponent', () => ({
      email: '',
      password: '',
      resetEmail: '',
      signUpData: {
         id: window.usersData.length + 1,
         nama: '',
         email: '',
         password: '',
         role: 'UPBJJ-UT',
         lokasi: 'UPBJJ UT Bandung',
      },


      signUp() {
         window.signUp(this.signUpData)
         window.location.href = 'dashboard.html';
         alert(`Selamat Datang! ${this.signUpData.nama}`);
      },

      signIn() {
         if (window.login(this.email, this.password)) {
            window.location.href = "dashboard.html";
         } else {
            alert("Email atau password salah!");
         }
      },

      resetPassword() {
         alert('Password direset!');
         this.$dispatch('reset-password-sent');
      }
   }));
});