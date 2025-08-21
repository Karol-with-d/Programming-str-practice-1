//Dado un texto y una palabra, reemplaza todas las apariciones exactas de esa palabra por asteriscos (*) del mismo tamaño.

function ocultarPalabra (texto,palabra) {
    const partes = texto.split(' ')
    const resultado = partes.map(p =>
        p ===palabra ? '*'.repeat(palabra.length) : p
    );
    return resultado.join(' ')
}


// //hola mundo, este es un ejercicio de programación
// //ejercicio 

console.log(ocultarPalabra('hola mundo, este es un ejercicio de programación', 'ejercicio'))


//Verifica si una palabra o frase es palíndroma (es una palabra, frase o secuencia que se lee igual de izquierda a derecha que de derecha a izquierda ) sin ignorar acentos ni signos, pero ignorando mayúsculas/minúsculas y espacios.


function esPalindromo(frase) { 
    const limpio = frase
    .toLowerCase()
    .replace(/ /g, '');

    const invertido = limpio.split('').reverse().join('');
    return limpio === invertido; 
}

palabra1 = esPalindromo('Anita lava la tina')
console.log(palabra1);

palabra2 = esPalindromo('Hola mundo');
console.log(palabra2);


