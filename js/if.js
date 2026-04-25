/* let menu = parseInt(prompt("Ingrese 1 para ver su cuenta, Ingrese 2 para extraccion, Ingrese 3 para deposito, otro numero para salir"));

if (menu == 1) {
    console.log("total de la cuenta: $50.000")
} else if(menu == 2){
    console.log("Limite de extraccion: $10.000")
} else if(menu == 3){
    console.log("Limite de deposito: $15.000")
} else{
    console.log("Retire su tarjeta")
} */

    /* Reemplazamos esta estructura con un switch case */

let menu = parseInt(prompt("Ingrese 1 para ver su cuenta, Ingrese 2 para extraccion, Ingrese 3 para deposito, otro numero para salir"));

switch (menu) {
    case 1:
        console.log("Total de la cuenta: $50.00")
        break;
    case 1:
        console.log("Limite de extraccion: $10.00")
        break;
    case 1:
        console.log("Limite de deposito: $15.000")
        break;
    default:
        console.log("Retire su tarjeta")
}
