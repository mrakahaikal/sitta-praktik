document.addEventListener('alpine:init', () => {
    Alpine.data('trackingComponent', () => ({
        searchDO: '',
        result: null,

        trackDelivery() {
            const data = window.bookTrackingData[this.searchDO];
            if (data) {
                this.result = data;
            } else {
                this.result = null;
                alert("Nomor DO tidak ditemukan");
            }
        },

        formatDateTime(str) {
            const bulanIndo = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
                "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
            const date = new Date(str.replace(" ", "T"));

            const tgl = String(date.getDate()).padStart(2, "0");
            const bln = bulanIndo[date.getMonth()];
            const thn = date.getFullYear();

            const jam = String(date.getHours()).padStart(2, "0");
            const menit = String(date.getMinutes()).padStart(2, "0");

            return `${tgl}-${bln}-${thn}<br>${jam}:${menit} WIB`;
        },
    }));

});