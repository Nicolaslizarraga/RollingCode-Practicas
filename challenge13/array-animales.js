//array de animales

let animales=["perro", "gato", "loro", "caballo", "pez"];

//agregar 2 animales (1 al principio y 1 al final)

animales.unshift ("tigre");
animales.push ("tiburon");

console.log (animales);

//eliminar el animal de la tercera posicion

animales.splice (3,1);

console.log (animales);

//mostrar el numero de animales

let numeroAnimales=(animales.length);

console.log (numeroAnimales)