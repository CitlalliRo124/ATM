let usuarioCorrecto = "Funval";
let contraseñaCorrecta = "Progra123";
let saldo = 1000;
let intentos = 0;

function iniciarSesion() {
  let usuario = document.getElementById("usuario").value;
  let password = document.getElementById("password").value;
  let mensaje = document.getElementById("mensajeLogin");

  if (usuario === usuarioCorrecto && password === contraseñaCorrecta) {
    document.getElementById("login").classList.add("hidden");
document.getElementById("menu").classList.remove("hidden");

  } else {
    intentos++;
    mensaje.textContent = "Credenciales incorrectas. Intento " + intentos + " de 3";

    if (intentos === 3) {
      mensaje.textContent = "Cuenta bloqueada.";
    }
  }
}
function togglePassword() {
  const input = document.getElementById("password");

  if (input.type === "password") {
    input.type = "text";
  } else {
    input.type = "password";
  }
}

function retirar() {
  let cantidad = parseFloat(prompt("Ingrese cantidad a retirar:"));
  if (cantidad > 0 && cantidad <= saldo) {
    saldo -= cantidad;
    document.getElementById("mensaje").textContent = "Retiro exitoso. Saldo: $" + saldo;
  } else {
    document.getElementById("mensaje").textContent = "Monto inválido o saldo insuficiente.";
  }
}

function depositar() {
  let cantidad = parseFloat(prompt("Ingrese cantidad a depositar:"));
  if (cantidad > 0) {
    saldo += cantidad;
    document.getElementById("mensaje").textContent = "Depósito exitoso. Saldo: $" + saldo;
  } else {
    document.getElementById("mensaje").textContent = "Monto inválido.";
  }
}

function verSaldo() {
  document.getElementById("mensaje").textContent = "Saldo actual: $" + saldo;
}

function salir() {
 document.getElementById("menu").classList.add("hidden");
document.getElementById("login").classList.remove("hidden");
  document.getElementById("mensaje").textContent = "";
}

