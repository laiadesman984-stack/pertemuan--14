import React, { Fragment } from "react";

class Catalog extends React.Component {
    constructor() {
        super();

        // Data master sesuai dengan file asli Anda
        this.books = [
            ["buku1.jpg", "Menguasai Pemrograman Berorientasi Objek", "Ade Rahmat Iskandar", "Informatika", 2020],
            ["buku2.jpg", "Dasar-Dasar Pemrograman dengan .NET", "Ade Rahmat Iskandar", "Informatika", 2019],
            ["buku3.jpg", "Metodologi Pengembangan Sistem Informasi", "Samiaji Sarosa", "Indeks", 2017],
            ["buku4.png", "Struktur Data", "Rosa A.S", "Modula", 2018],
            ["buku5.jpg", "Dasar Pemrograman Python 3", "Abdul Kadir", "Andi Publisher", 2018],
            ["buku6.jpeg", "Sistem Basis Data Dan Sql", "Didik Setiyadi", "Mitra Wacana Media", 2020],
            ["buku7.jpg", "Perancangan Basis Data Teori", "Sihartini", "Deepublish", 2020],
            ["buku8.jpg", "Teori Dan Praktek Sistem Operasi", "Zaid Romegar Mair", "Deepublish", 2018]
        ];
    }

    // Fungsi helper untuk mencetak satu kartu buku (Grid 3 kolom menggunakan col-sm-4)
    renderBookCard(book, index) {
        return (
            <div className="col-4 col-sm-4 mb-4" key={index}>
                <div className="card text-center h-100 shadow-sm" style={{ borderColor: "#e9ecef" }}>
                    <div className="card-body d-flex flex-column align-items-center justify-content-between p-3">
                        {/* Gambar Buku */}
                        <div style={{ width: "120px", height: "160px", overflow: "hidden", marginBottom: "10px" }}>
                            <img
                                src={`img/${book[0]}`}
                                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                alt={book[1]}
                            />
                        </div>

                        {/* Judul Buku */}
                        <h5 className="card-title title mb-1" style={{ fontSize: "13px", fontWeight: "600", color: "#212529", lineHeight: "1.3" }}>
                            {book[1]}
                        </h5>

                        {/* Nama Penulis */}
                        <p className="card-text author text-muted mb-1" style={{ fontSize: "11px" }}>
                            {book[2]}
                        </p>

                        {/* Penerbit & Tahun */}
                        <p className="card-text text-muted publisher mb-0" style={{ fontSize: "10px" }}>
                            {book[3]} <span className="year">{book[4]}</span>
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    render() {
        // Memisahkan data agar pas 3 buku kesamping sesuai gambar contoh:
        // Section Popular: OOP (index 0), Python 3 (index 4), Basis Data (index 5)
        const popularBooks = [this.books[0], this.books[4], this.books[5]];

        // Section Our Books: OOP (index 0), .NET (index 1), Metodologi (index 2)
        const ourBooks = [this.books[0], this.books[1], this.books[2]];

        return (
            <Fragment>
                <div className="container py-4" style={{ maxWidth: "900px" }}>
                    
                    {/* Filter Radio Button "Title" di bagian paling atas */}
                    <div className="d-flex align-items-center mb-4 pl-1" style={{ fontSize: "14px" }}>
                        <input type="radio" id="title" name="filter" defaultChecked className="mr-2" />
                        <label htmlFor="title" className="mb-0 text-dark font-weight-normal">Title</label>
                    </div>

                    {/* --- SECTION POPULAR --- */}
                    <div className="row mb-2">
                        <div className="col-12">
                            <h3 className="pb-2 mb-3 text-dark border-bottom" style={{ fontSize: "20px", fontWeight: "500" }}>
                                Popular
                            </h3>
                        </div>
                    </div>
                    <div className="row mb-5">
                        {popularBooks.map((book, index) => this.renderBookCard(book, `pop-${index}`))}
                    </div>

                    {/* --- SECTION OUR BOOKS --- */}
                    <div className="row mb-2">
                        <div className="col-12">
                            <h3 className="pb-2 mb-3 text-dark border-bottom" style={{ fontSize: "20px", fontWeight: "500" }}>
                                Our Books
                            </h3>
                        </div>
                    </div>
                    <div className="row">
                        {ourBooks.map((book, index) => this.renderBookCard(book, `our-${index}`))}
                    </div>

                </div>
            </Fragment>
        );
    }
}

export default Catalog;