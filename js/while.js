/* El ciclo while es una estructura de control que permite ejecutar repetidamente un bloque de codigo mientras una condicion booleana sea verdadera */
/* 
while (condition) {
    //codigo a ejecutar mientras la condicion sea verdadera
} */
/* Si la condicion nunca se vuelve FALSE, el bucle se ejecutara indefinidamente, causando un bucle infinito */
/* Para evitar esto siempre tenemos que asegurarnos que la condicion pueda cambiar dentro del bucle */

let continuar = true;

while (continuar) {
    let menu = parseInt(prompt("Ingrese 1 para ver su cuenta\ningrese 2 para extraccion \nIngrese 3 para deposito\nOtro numero para salir"))

    switch (menu) {
        case 1:
            console.log("Total de la cuenta: $50.000")
            break;
        case 2:
            console.log("Limite de extraccion: $10.000")
            break;
        case 3:
            console.log("Limite de deposito: $15.000")
            break;
    
        default:
            console.log("Opcion incorrecta");
    }

    let confirmacion = prompt("Desea hacer otra consulta? (SI/NO)").toLocaleLowerCase()
    if (confirmacion == "no"){
        continuar = false
        console.log("Retire su tarjeta")
    }
}