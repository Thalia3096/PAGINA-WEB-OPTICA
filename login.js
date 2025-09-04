document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("loginForm");
    const message = document.getElementById("loginMessage");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const user = form.username.value.trim();
        const pass = form.password.value.trim();

        // Usuario y contraseña simulados
        if (user === "admin" && pass === "1234") {
            message.style.color = "green";
            message.textContent = "¡Bienvenido, " + user + "!";
        } else {
            message.style.color = "red";
            message.textContent = "Usuario o contraseña incorrectos.";
        }
    });
});