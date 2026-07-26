// Microsoft Word Toolbar Question Database for Class 10 TKJ
const TOOLBAR_DATABASE = [
    {
        id: "bold",
        name: "Bold",
        tab: "Home",
        group: "Font",
        shortcut: "Ctrl + B",
        description: "Menebalkan huruf/teks yang dipilih agar terlihat lebih menonjol",
        hint: "Gunakan fitur ini untuk memberi penekanan pada kata kunci atau judul.",
        svg: `<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M13.5 15.5H9v-3h4.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5zM13 10.5H9v-3h4c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5zM6 4.5v15h7.5c2.48 0 4.5-2.02 4.5-4.5 0-1.63-.87-3.06-2.17-3.85C16.48 10.45 17 9.29 17 8c0-2.21-1.79-4-4-4H6z"/></svg>`
    },
    {
        id: "italic",
        name: "Italic",
        tab: "Home",
        group: "Font",
        shortcut: "Ctrl + I",
        description: "Memiringkan teks yang dipilih (biasanya untuk istilah asing atau kutipan)",
        hint: "Digunakan pada kata-kata bahasa asing seperti 'online' atau 'database'.",
        svg: `<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M10 4v3h2.21l-3.42 10H6v3h8v-3h-2.21l3.42-10H18V4h-8z"/></svg>`
    },
    {
        id: "underline",
        name: "Underline",
        tab: "Home",
        group: "Font",
        shortcut: "Ctrl + U",
        description: "Memberi garis bawah pada teks yang dipilih",
        hint: "Biasa dipakai untuk menandai link/tautan atau judul naskah.",
        svg: `<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M12 17c3.31 0 6-2.69 6-6V3h-2.5v8c0 1.93-1.57 3.5-3.5 3.5S8.5 12.93 8.5 11V3H6v8c0 3.31 2.69 6 6 6zm-7 2v2h14v-2H5z"/></svg>`
    },
    {
        id: "strikethrough",
        name: "Strikethrough",
        tab: "Home",
        group: "Font",
        shortcut: "Alt + K",
        description: "Memberikan garis coretan horizontal di tengah teks",
        hint: "Digunakan untuk menandai teks yang direvisi atau dibatalkan.",
        svg: `<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M9.5 10v7h-1.5v-1.2c-.6.9-1.6 1.4-2.7 1.4-2.1 0-3.8-1.6-3.8-3.7 0-2.1 1.7-3.7 3.8-3.7 1.1 0 2.1.5 2.7 1.4V10h1.5zm-4 2.2c-1.2 0-2.1.9-2.1 2.1 0 1.2.9 2.1 2.1 2.1 1.2 0 2.1-.9 2.1-2.1 0-1.2-.9-2.1-2.1-2.1zM13 6h1.7v4.2c.6-.9 1.6-1.4 2.7-1.4 2.1 0 3.8 1.6 3.8 3.7 0 2.1-1.7 3.7-3.8 3.7-1.1 0-2.1-.5-2.7-1.4V17H13V6zm4.3 6.2c-1.2 0-2.1.9-2.1 2.1 0 1.2.9 2.1 2.1 2.1 1.2 0 2.1-.9 2.1-2.1 0-1.2-.9-2.1-2.1-2.1zM2 11h20v2H2z"/></svg>`
    },
    {
        id: "subscript",
        name: "Subscript",
        tab: "Home",
        group: "Font",
        shortcut: "Ctrl + =",
        description: "Membuat karakter kecil di bawah garis dasar teks (contoh: H₂O)",
        hint: "Dipakai untuk penulisan rumus kimia seperti H2O atau CO2.",
        svg: `<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M5.82 5.5L9 11.23 12.18 5.5h2.64L10.3 13l4.64 7.5h-2.67L9 14.65 5.73 20.5H3.06L7.7 13 3.18 5.5h2.64zm13.1 9.5h3.08v1.36l-1.92 2.15v.06h1.96V20h-3.32v-1.25l1.92-2.19v-.06h-1.72V15z"/></svg>`
    },
    {
        id: "superscript",
        name: "Superscript",
        tab: "Home",
        group: "Font",
        shortcut: "Ctrl + Shift + +",
        description: "Membuat karakter kecil di atas garis dasar teks (contoh: x²)",
        hint: "Dipakai untuk penulisan pangkat matematika atau derajat.",
        svg: `<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M5.82 8.5L9 14.23 12.18 8.5h2.64L10.3 16l4.64 7.5h-2.67L9 17.65 5.73 23.5H3.06L7.7 16 3.18 8.5h2.64zm13.1-4.5h3.08v1.36l-1.92 2.15v.06h1.96V9h-3.32V7.75l1.92-2.19v-.06h-1.72V4z"/></svg>`
    },
    {
        id: "align_left",
        name: "Align Left",
        tab: "Home",
        group: "Paragraph",
        shortcut: "Ctrl + L",
        description: "Mengatur perataan teks agar rata pada pinggir sebelah kiri",
        hint: "Pengaturan standar untuk paragraf tulisan bahasa Indonesia.",
        svg: `<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M3 19h18v-2H3v2zm0-4h12v-2H3v2zm0-4h18V9H3v2zm0-6v2h12V5H3z"/></svg>`
    },
    {
        id: "align_center",
        name: "Center Align",
        tab: "Home",
        group: "Paragraph",
        shortcut: "Ctrl + E",
        description: "Mengatur perataan teks agar berada di tengah-tengah dokumen",
        hint: "Sangat cocok untuk membuat Judul Bab atau Puisi.",
        svg: `<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M7 19h10v-2H7v2zm-4-4h18v-2H3v2zm4-4h10V9H7v2zm-4-6v2h18V5H3z"/></svg>`
    },
    {
        id: "align_right",
        name: "Align Right",
        tab: "Home",
        group: "Paragraph",
        shortcut: "Ctrl + R",
        description: "Mengatur perataan teks agar rata pada pinggir sebelah kanan",
        hint: "Biasa dipakai untuk tanggal surat atau tanda tangan di kanan bawah.",
        svg: `<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M3 19h18v-2H3v2zm6-4h12v-2H9v2zm-6-4h18V9H3v2zm6-6v2h12V5H9z"/></svg>`
    },
    {
        id: "align_justify",
        name: "Justify",
        tab: "Home",
        group: "Paragraph",
        shortcut: "Ctrl + J",
        description: "Mengatur perataan teks agar seimbang dan rata di batas kiri & kanan",
        hint: "Biasa digunakan pada makalah formal, buku, dan laporan ilmiah.",
        svg: `<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M3 5h18v2H3V5zm0 4h18v2H3V9zm0 4h18v2H3v-2zm0 4h18v2H3v-2z"/></svg>`
    },
    {
        id: "bullets",
        name: "Bullets",
        tab: "Home",
        group: "Paragraph",
        shortcut: "Alt + H + U",
        description: "Membuat daftar poin-poin tidak berurutan menggunakan simbol ikon",
        hint: "Menampilkan daftar item menggunakan titik hitam atau simbol.",
        svg: `<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M4 10.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm0-6c-.83 0-1.5.67-1.5 1.5S3.17 7.5 4 7.5 5.5 6.83 5.5 6 4.83 4.5 4 4.5zm0 12c-.83 0-1.5.68-1.5 1.5s.68 1.5 1.5 1.5 1.5-.68 1.5-1.5-.67-1.5-1.5-1.5zM7 19h14v-2H7v2zm0-6h14v-2H7v2zm0-8v2h14V5H7z"/></svg>`
    },
    {
        id: "numbering",
        name: "Numbering",
        tab: "Home",
        group: "Paragraph",
        shortcut: "Alt + H + N",
        description: "Membuat daftar rincian berurutan menggunakan angka atau huruf (1, 2, a, b)",
        hint: "Digunakan ketika urutan langkah atau penomoran penting.",
        svg: `<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M2 17h2v.5H3v1h1v.5H2v1h3v-4H2v1zm1-9h1V4H2v1h1v3zm-1 3h1.8L2 13.1v.9h3v-1H3.2L5 10.9V10H2v1zm5-6v2h14V5H7zm0 14h14v-2H7v2zm0-6h14v-2H7v2z"/></svg>`
    },
    {
        id: "insert_table",
        name: "Insert Table",
        tab: "Insert",
        group: "Tables",
        shortcut: "Alt + N + T",
        description: "Membuat dan menyisipkan tabel berkolom dan baris ke dalam dokumen",
        hint: "Cocok untuk menyusun jadwal pelajaran atau data berstruktur.",
        svg: `<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M3 3v18h18V3H3zm8 16H5v-4h6v4zm0-6H5V9h6v4zm0-6H5V5h6v4zm8 12h-6v-4h6v4zm0-6h-6V9h6v4zm0-6h-6V5h6v4z"/></svg>`
    },
    {
        id: "insert_picture",
        name: "Insert Picture",
        tab: "Insert",
        group: "Illustrations",
        shortcut: "Alt + N + P",
        description: "Memasukkan gambar/foto dari komputer atau penyimpanan ke dokumen",
        hint: "Menambahkan ilustrasi visual atau bagan ke lembar kerja.",
        svg: `<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/></svg>`
    },
    {
        id: "save_doc",
        name: "Save",
        tab: "Quick Access",
        group: "File",
        shortcut: "Ctrl + S",
        description: "Menyimpan perubahan terbaru dokumen ke dalam file disk komputer",
        hint: "Dilambangkan dengan ikon disket floppy klasik.",
        svg: `<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z"/></svg>`
    },
    {
        id: "undo",
        name: "Undo",
        tab: "Quick Access",
        group: "Quick Access",
        shortcut: "Ctrl + Z",
        description: "Membatalkan tindakan atau perintah terakhir yang baru saja dilakukan",
        hint: "Dilambangkan dengan panah melengkung ke arah kiri.",
        svg: `<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M12.5 8c-2.65 0-5.05.99-6.9 2.6L2 7v9h9l-3.62-3.62c1.39-1.16 3.16-1.88 5.12-1.88 3.54 0 6.55 2.31 7.6 5.5l2.37-.78C21.08 11.03 17.15 8 12.5 8z"/></svg>`
    },
    {
        id: "redo",
        name: "Redo",
        tab: "Quick Access",
        group: "Quick Access",
        shortcut: "Ctrl + Y",
        description: "Mengulang kembali aksi yang sebelumnya sempat dibatalkan oleh Undo",
        hint: "Dilambangkan dengan panah melengkung ke arah kanan.",
        svg: `<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M18.4 10.6C16.55 8.99 14.15 8 11.5 8c-4.65 0-8.58 3.03-9.96 7.22L3.9 16c1.05-3.19 4.05-5.5 7.6-5.5 1.95 0 3.73.72 5.12 1.88L13 16h9V7l-3.6 3.6z"/></svg>`
    },
];
