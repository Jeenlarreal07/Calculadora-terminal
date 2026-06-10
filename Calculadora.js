const prompt = require('prompt-sync')({ sigint: true });
function pedirNumero(mensaje) {
    while (true) {
        const entrada = prompt(mensaje);
        const numero = parseFloat(entrada);
        
        if (!isNaN(numero)) {
            return numero;
        }
        console.log("Error: Por favor, ingresa un número válido.");
    }
}
let continuar = true;
console.log("=== BIENVENIDO A LA CALCULADORA CIENTÍFICA ===");
while (continuar) {
    console.log("\n--- MENÚ DE OPCIONES ---");
    console.log("1. Suma");
    console.log("2. Resta");
    console.log("3. Multiplicación");
    console.log("4. División");
    console.log("5. Potencia (Math.pow)");
    console.log("6. Raíz Cuadrada (Math.sqrt)");
    console.log("7. Seno (Math.sin)");
    console.log("8. Coseno (Math.cos)");
    console.log("9. Tangente (Math.tan)");
    console.log("10. Salir");
    const opcion = prompt("Selecciona una opción (1-10): ");
    switch (opcion) {
        case '1': {
            const num1 = pedirNumero("Ingresa el primer número: ");
            const num2 = pedirNumero("Ingresa el segundo número: ");
                                     //texto decorativo para el resultado de la suma
            console.log(`=> Resultado: ${num1} + ${num2} = ${num1 + num2}`);
            break;
        }
        case '2': {
            const num1 = pedirNumero("Ingresa el primer número: ");
            const num2 = pedirNumero("Ingresa el segundo número: ");
                                     //texto decorativo para el resultado de la resta
            console.log(`=> Resultado: ${num1} - ${num2} = ${num1 - num2}`);
            break;
        }
        case '3': {
            const num1 = pedirNumero("Ingresa el primer número: ");
            const num2 = pedirNumero("Ingresa el segundo número: ");
                                      //texto decorativo para el resultado de la multiplicación
            console.log(`=> Resultado: ${num1} * ${num2} = ${num1 * num2}`);
            break;
        }
        case '4': {
            const num1 = pedirNumero("Ingresa el dividendo (número a dividir): ");
            const num2 = pedirNumero("Ingresa el divisor: ");
            if (num2 === 0) {
                console.log("Error: No se puede dividir entre cero.");
            } else {                      //texto decorativo para el resultado de la división
                console.log(`=> Resultado: ${num1} / ${num2} = ${num1 / num2}`);
            }
            break;
        }
        case '5': {
            const base = pedirNumero("Ingresa la base: ");
            const exponente = pedirNumero("Ingresa el exponente: ");
                                     //texto decorativo para el resultado de la potencia
            console.log(`=> Resultado: ${base}^${exponente} = ${Math.pow(base, exponente)}`);
            break;
        }
        case '6': {
            const num = pedirNumero("Ingresa el número para calcular la raíz cuadrada: ");
            if (num < 0) {
                console.log("Error: No se puede calcular la raíz cuadrada de un número negativo en el campo de los reales.");
            } else {                     //texto decorativo para el resultado de la raíz cuadrada
                console.log(`=> Resultado: √${num} = ${Math.sqrt(num)}`);
            }
            break;
        }
        case '7': {
            const grados = pedirNumero("Ingresa el ángulo en grados: ");
            const radianes = grados * (Math.PI / 180); 
                                     //texto decorativo para el resultado del seno
            console.log(`=> Resultado: Seno(${grados}°) = ${Math.sin(radianes).toFixed(4)}`);
            break;
        }
        case '8': {
            const grados = pedirNumero("Ingresa el ángulo en grados: ");
            const radianes = grados * (Math.PI / 180);
                                        //texto decorativo para el resultado del coseno
            console.log(`=> Resultado: Coseno(${grados}°) = ${Math.cos(radianes).toFixed(4)}`);
            break;
        }
        case '9': {
            const grados = pedirNumero("Ingresa el ángulo en grados: ");
            if ((grados - 90) % 180 === 0) {
                console.log("Error: La tangente no está definida para este ángulo.");
            } else {
                const radianes = grados * (Math.PI / 180);
                                            //texto decorativo para el resultado de la tangente
                console.log(`=> Resultado: Tangente(${grados}°) = ${Math.tan(radianes).toFixed(4)}`);
            }
            break;
        }
        case '10':
            console.log("¡Gracias por usar la calculadora! Saliendo del programa...");
            continuar = false; 
            break;
        default:
            console.log("Error: Opción no válida. Elige un número del 1 al 10.");
            break;
    }
}  