
// SIMULADOR: Weep-Indumentaria

// Productos de nuestro inventario
const producto1 = "Remera retro";
const producto2 = "Campera vintage";
const producto3 = "Pantalón clásico";

// Stock inicial de cada producto
let stockRemeras = 10;
let stockCamperas = 5;
let stockPantalones = 8;

console.log("Bienvenido a Weep-Indumentaria");
console.log("Inventario inicial:");
console.log(producto1 + ": " + stockRemeras + " unidades");
console.log(producto2 + ": " + stockCamperas + " unidades");
console.log(producto3 + ": " + stockPantalones + " unidades");

let nombre = prompt("¿Cuál es tu nombre?");

console.log("Bienvenido " + nombre);


let continuar = "si";

// BUCLE PRINCIPAL DEL SIMULADOR
while (continuar === "si") {

    // Menú principal
    let opcion = prompt(
        "¿Qué producto deseas comprar?\n" +
        "1 - Remera retro\n" +
        "2 - Campera vintage\n" +
        "3 - Pantalón clásico"
    );

    // Evaluar el producto seleccionado
    if (opcion === "1") {

        console.log("Seleccionaste: " + producto1);

        let cantidad = Number(prompt("¿Cuántas remeras deseas comprar?"));

        if (cantidad > 0 && cantidad <= stockRemeras) {
            stockRemeras = stockRemeras - cantidad;
            console.log("Venta realizada correctamente.");
            console.log("Stock restante: " + stockRemeras);
        } else {
            console.log("Cantidad inválida o stock insuficiente.");
        }

    } else if (opcion === "2") {

        console.log("Seleccionaste: " + producto2);

        let cantidad = Number(prompt("¿Cuántas camperas deseas comprar?"));

        if (cantidad > 0 && cantidad <= stockCamperas) {
            stockCamperas = stockCamperas - cantidad;
            console.log("Venta realizada correctamente.");
            console.log("Stock restante: " + stockCamperas);
        } else {
            console.log("Cantidad inválida o stock insuficiente.");
        }

    } else if (opcion === "3") {

        console.log("Seleccionaste: " + producto3);

        let cantidad = Number(prompt("¿Cuántos pantalones deseas comprar?"));

        if (cantidad > 0 && cantidad <= stockPantalones) {
            stockPantalones = stockPantalones - cantidad;
            console.log("Venta realizada correctamente.");
            console.log("Stock restante: " + stockPantalones);
        } else {
            console.log("Cantidad inválida o stock insuficiente.");
        }

    } else {
        console.log("Opción inválida.");
    }

    // Consultar si desea realizar otra venta
    continuar = prompt("¿Deseas realizar otra venta? Escribí si o no.");
}

console.log("Gracias por utilizar Weep-Indumentaria.");
console.log("Simulador finalizado.");
