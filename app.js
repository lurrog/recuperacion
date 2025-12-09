// ===============================
//  VARIABLES
// ===============================
const registerScreen = document.getElementById("registerScreen");
const loginScreen = document.getElementById("loginScreen");
const appScreen = document.getElementById("appScreen");

const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");

const regUser = document.getElementById("regUser");
const regPass = document.getElementById("regPass");
const regMsg = document.getElementById("regMsg");

const logUser = document.getElementById("logUser");
const logPass = document.getElementById("logPass");
const loginMsg = document.getElementById("loginMsg");

const welcome = document.getElementById("welcome");
const logoutBtn = document.getElementById("logoutBtn");

// ===============================
//  REGISTRO
// ===============================
registerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    localStorage.setItem("user", regUser.value.trim());
    localStorage.setItem("pass", regPass.value.trim());

    regMsg.textContent = "Usuario registrado con éxito ✔";
});

// ===============================
//  LOGIN
// ===============================
loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const savedUser = localStorage.getItem("user");
    const savedPass = localStorage.getItem("pass");

    if (logUser.value.trim() === savedUser && logPass.value.trim() === savedPass) {

        // OCULTAR LOGIN Y REGISTRO
        loginScreen.classList.add("hidden");
        registerScreen.classList.add("hidden");

        // MOSTRAR CONTENIDO (ESTE ERA EL ERROR)
        appScreen.classList.remove("hidden");

        welcome.textContent = "Bienvenido, " + savedUser + "!";

    } else {
        loginMsg.textContent = "Usuario o contraseña incorrectos ❌";
    }
});

// ===============================
//  LOGOUT
// ===============================
logoutBtn.addEventListener("click", () => {
    appScreen.classList.add("hidden");
    loginScreen.classList.remove("hidden");
});
