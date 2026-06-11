const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

// 1. Cek localStorage saat halaman pertama kali dimuat
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    body.setAttribute('data-theme', savedTheme);
} else {
    // Jika belum ada di localStorage, cek preferensi sistem pengguna (opsional)
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const defaultTheme = prefersDark ? 'dark' : 'light';
    body.setAttribute('data-theme', defaultTheme);
}

// 2. Event listener untuk tombol toggle
themeToggleBtn.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    // Terapkan tema baru
    body.setAttribute('data-theme', newTheme);
    // Simpan ke localStorage
    localStorage.setItem('theme', newTheme);
});
