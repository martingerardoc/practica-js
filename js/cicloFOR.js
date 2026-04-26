/* EL ciclo FOR es una estructura de control que permite repetir un bloque de codigo un numero determinado de veces
controlando la repeticion mediante tres componentes claves:
1-> Inicializacion: Se ejecuta una vez al incio y generalmente se usa para declarar e inicializar una variable contador
2-> Condicion: Se evalua antes de cada iteracion; mientras sea verdadera, el ciclo continua.
3-> Actualizavion: Se ejecuta al final de cada iteracion para modificar el contador, usualmente incrementandolo o decrementandolo.
*/

let continuar = "si"

while (continuar !== "no") {
    let numero = parseInt(prompt("Ingrese el numero a multiplicar"))

    for (let i = 0; i <= 10; i++) {
        let resultado = numero * i

        console.log(numero + "X" + i + "=" + resultado)
        
    }
    continuar = prompt ("Desea realizar otra operacion?")
}
prompt("Gracias por utilizar la aplicacion")
/*  */

