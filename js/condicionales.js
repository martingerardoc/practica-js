/* Las estructuras condicionales permites que un programa ejecute diferenctes bloques de codigo segun se cumplan o no ciertas condiciones
if-> ejecuta un bloque de codigo si la condicion es verdadera
else if-> permite evaluar condiciones adicionales si la primera es falsa
else-> ejecuta un bloque de codigo si ninguna condicion anterior se cumple
*/
const edad = 20;

if (edad >= 18) {
    console.log("Eres mayor de edad")
}else {
    console.log("Eres menor de edad")
}

/* Switch-> Es util cuando se evaluan multiples valores posibles de una misma variable */

const dia = 'martes';
switch (dia) {
    case 'lunes':
        console.log("Inicio de semana")
        break;
    case 'martes':
        console.log("Segundo dia de la semana")
        break
    default:
        console.log("otro dia")
        break;
}