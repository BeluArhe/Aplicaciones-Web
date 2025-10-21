//script.js
function saludar() {
    //const no puedo reasignar valores /inicializar es obligatorio
    //let reasignar valores /inicializar es opcional 
    const nombre = prompt("¿Cuál es tu nombre?");
    const mensaje = `Hola, ${nombre}! Bienvenido a nuestro sitio web.`;
    document.getElementById("mensaje").innerText = mensaje;
}

function sumar() {
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    const suma = num1 + num2;
    document.getElementById("resultadoSuma").innerText = `La suma de ${num1} y ${num2} es ${suma}.`;
}
//funcion tabla demultiplicar
function mostrarTabla() {
    const numero = parseInt(document.getElementById("numero").value);
    const lista = document.getElementById("tabla");
    lista.innerHTML = ""; // Limpiar la lista antes de agregar nuevos elementos
for (let i = 1; i <= 10; i++) {
    const elemento = document.createElement("li");
    elemento.textContent = `${numero} x ${i} = ${numero * i}`;
    lista.appendChild(elemento);

}
}
function fibonacciNumero() {
    const n = parseInt(document.getElementById("fibonacciNumero").value);
    let a = 0, b = 1, siguiente;
    let resultado = `Los primeros ${n} números de Fibonacci son: `;

    for (let i = 0; i < n; i++) {
        resultado += `${a} `;
        siguiente = a + b;
        a = b;
        b = siguiente;
    }
    document.getElementById("fibonacciResultado").innerText = resultado;
}

// Función para contar vocales
function contarVocales() {
    const palabra = document.getElementById("palabraVocales").value.toLowerCase();
    const vocales = ['a', 'e', 'i', 'o', 'u'];
    let contador = 0;
    let detalles = "";

    for (let letra of palabra) {
        if (vocales.includes(letra)) {
            contador++;
        }
    }

    detalles = `La palabra "${palabra}" tiene ${contador} vocal(es).`;
    document.getElementById("resultadoVocales").innerText = detalles;
}

// Función para dibujar triángulo equilátero con asteriscos
function dibujarTriangulo() {
    const altura = parseInt(document.getElementById("alturaTriangulo").value);
    let triangulo = "";

    for (let i = 1; i <= altura; i++) {
        // Agregar espacios para centrar
        for (let j = 0; j < altura - i; j++) {
            triangulo += " ";
        }
        // Agregar asteriscos (número impar: 2*i - 1)
        for (let k = 0; k < (2 * i - 1); k++) {
            triangulo += "*";
        }
        triangulo += "\n";
    }

    document.getElementById("resultadoTriangulo").innerText = triangulo;
}

// Función para analizar array
function analizarArray() {
    const cantidadElementos = parseInt(prompt("¿Cuántos números quieres ingresar?"));
    let numeros = [];

    // Llenar el array con los números del usuario
    for (let i = 0; i < cantidadElementos; i++) {
        let numero = parseFloat(prompt(`Ingresa el número ${i + 1}:`));
        numeros.push(numero);
    }

    // Calcular mayor, menor y promedio
    let mayor = Math.max(...numeros);
    let menor = Math.min(...numeros);
    let suma = numeros.reduce((acum, num) => acum + num, 0);
    let promedio = suma / numeros.length;

    // Mostrar resultados
    let resultado = `Array: [${numeros.join(", ")}]\n`;
    resultado += `Mayor: ${mayor}\n`;
    resultado += `Menor: ${menor}\n`;
    resultado += `Promedio: ${promedio.toFixed(2)}`;

    document.getElementById("resultadoArray").innerText = resultado;
}
