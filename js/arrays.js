const jugadores = ["messi", "Dibu Martinez", "Cuti Romero", "Lautaro Martines", "Julian ALvarez"]

console.log(jugadores)/* Aqui vemos todo el listadod el array */

console.log(jugadores[3])/* Aqui podemos verlos por medio de su indice */

/* El metodo length nos ayuda a saber cuantos elementos tenemos en el array */

console.log(jugadores.length)

//Metodo push añade un elemento al final del array
jugadores.push("Paulo Dybala")
console.log(jugadores)

// Metodo unshift movemos todo el indexado un lugar

jugadores.unshift("Leandro Paredes")
console.log(jugadores)

// metodo pop elimina el ultimo elemento del array

jugadores.pop()
console.log(jugadores)

// Metodo shift elimina el primer elemento del array

jugadores.shift()
console.log(jugadores)

// Ahora veremos los metodos para interactuar con la info

// includes, es un booleano que busca un elemento dentro del array y devuelve un true o false si es que esta

console.log(jugadores.includes("messi")) // esto devolveria true

// IndexOf() busca un elemento dentro del array y si lo encuentra me devuelve el numero del indice

