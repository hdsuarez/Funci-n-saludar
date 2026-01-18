// Función que saluda
function saludar(nombre) {
    alert("Hola " + nombre);
}

// Lista de nombres inicial
let nombres = ["Ana", "Juan", "María", "Pedro"];

// 1. Pedimos un nombre al usuario
let nuevoNombre = prompt("Escribe un nombre para agregar a la lista");

// 2. Agregamos el nombre a la lista
nombres.push(nuevoNombre);

// 3. Un solo bucle saluda a todos
for (let i = 0; i < nombres.length; i++) {
    saludar(nombres[i]);
}
