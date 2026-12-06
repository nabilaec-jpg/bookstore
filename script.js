// FUNGSI LOGIN DAN DAFTAR

function showLogin() {
    document.getElementById("login-form").style.display = "block";
    document.getElementById("register-form").style.display = "none";
    document.getElementById("tab-login").classList.add("selected");
    document.getElementById("tab-register").classList.remove("selected");
}

function showRegister() {
    document.getElementById("login-form").style.display = "none";
    document.getElementById("register-form").style.display = "block";
    document.getElementById("tab-register").classList.add("selected");
    document.getElementById("tab-login").classList.remove("selected");
}

// DAFTAR
function register() {
    const username = document.getElementById("register-username").value.trim();
    const password = document.getElementById("register-password").value;

    if (!username || !password) {
        alert("Isi nama dan password terlebih dahulu!");
        return;
    }

    if (password.length < 6) {
        alert("Password minimal 6 karakter!");
        return;
    }

    try {
        localStorage.setItem("pinkUser", username);
        localStorage.setItem("pinkPassword", password);

        alert("Daftar berhasil! Sekarang silakan login.");

        document.getElementById("login-username").value = username;
        document.getElementById("login-password").value = "";

        showLogin();
    } catch (error) {
        alert("Penyimpanan akun gagal. Coba buka Preview kembali.");
    }
}

// LOGIN
function login() {
    const username = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value;

    const savedUser = localStorage.getItem("pinkUser");
    const savedPassword = localStorage.getItem("pinkPassword");

    if (!savedUser || !savedPassword) {
        alert("Akun belum ditemukan. Silakan daftar kembali.");
        return;
    }

    if (
        username.toLowerCase() === savedUser.trim().toLowerCase() &&
        password === savedPassword
    ) {
        localStorage.setItem("pinkSession", savedUser);
        showMainPage();
    } else {
        alert("Login gagal. Periksa kembali nama dan password.");
    }
}

// TAMPILKAN TOKO
function showMainPage() {
    document.getElementById("auth-page").style.display = "none";
    document.getElementById("main-page").style.display = "block";

    document.getElementById("username-display").innerText =
        "Hi, " + localStorage.getItem("pinkSession") + " ♡";
}

// LOGOUT
function logout() {
    localStorage.removeItem("pinkSession");

    document.getElementById("main-page").style.display = "none";
    document.getElementById("auth-page").style.display = "flex";

    document.getElementById("login-username").value = "";
    document.getElementById("login-password").value = "";

    showLogin();
}

// KERANJANG
let cart = 0;

function addCart() {
    cart++;
    document.getElementById("cart-count").innerText = cart;
    alert("Buku berhasil ditambahkan ke keranjang ♡");
}

// FILTER
function filterBook(category, button) {
    document.querySelectorAll(".book-card").forEach(book => {
        book.style.display =
            category === "Semua" ||
            book.dataset.category === category ? "block" : "none";
    });

    document.querySelectorAll(".categories button").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");
}

// PENCARIAN
document.getElementById("search").addEventListener("input", function() {
    const keyword = this.value.toLowerCase();

    document.querySelectorAll(".book-card").forEach(book => {
        const title = book.querySelector("h3").innerText.toLowerCase();
        book.style.display = title.includes(keyword) ? "block" : "none";
    });
});

// CEK LOGIN
if (localStorage.getItem("pinkSession")) {
    showMainPage();
} else {
    document.getElementById("auth-page").style.display = "flex";
    document.getElementById("main-page").style.display = "none";
    showLogin();
}
alert(
    "Username tersimpan: " + localStorage.getItem("pinkUser") +
    "\nPassword tersimpan: " + (localStorage.getItem("pinkPassword") ? "Ada" : "Tidak ada")
);