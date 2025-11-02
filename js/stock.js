document.addEventListener('alpine:init', () => {
    Alpine.data('booksComponent', () => ({
        searchQuery: '',
        books: window.booksData,

        newBook: {
            kodeLokasi: '',
            kodeBarang: '',
            namaBarang: '',
            jenisBarang: '',
            edisi: '',
            stok: 0,
            cover: ''
        },

        get filteredBooks() {
            if (!this.searchQuery) return this.books;
            const q = this.searchQuery.toLowerCase();
            return this.books.filter(book =>
                book.namaBarang.toLowerCase().includes(q) ||
                book.kodeBarang.toLowerCase().includes(q) ||
                book.jenisBarang.toLowerCase().includes(q)
            );
        },

        addBook() {
            if (!this.newBook.kodeBarang || !this.newBook.namaBarang) {
                alert("Kode Barang dan Nama Barang wajib diisi");
                return;
            }
            this.books.push({ ...this.newBook });
            // reset form
            this.newBook = {
                kodeLokasi: '',
                kodeBarang: '',
                namaBarang: '',
                jenisBarang: '',
                edisi: '',
                stok: 0,
                cover: ''
            };
            this.$dispatch('book-saved');
        },

        deleteBook(kodeBarang) {
            if (confirm("Apakah Anda yakin ingin menghapus buku?")) {
                this.books = this.books.filter(b => b.kodeBarang !== kodeBarang);
            }
        }
    }));
});