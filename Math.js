//1º
export function suma(numero1, numero2) {
    return numero1 + numero2
}
//2º
export function resta(numero3, numero4) {
    return numero3 - numero4
}
//3º
export function multiplicacion(numero5, numero6) {
    return numero5 * numero6
}
//4º
export function division(numero7, numero8) {
    return numero7 / numero8
}
// 5º
export function analisarNumeros(numeros9) {
    const copia = [...numeros9].sort((a, b) => a - b)

    const menor = copia[0]
    const mayor = copia[copia.length - 1]
    const medio = copia[Math.floor(copia.length / 2)]

    return { menor, mayor, medio }
}

// 6º
export function modulo(numero10, numero11) {
    return numero10 % numero11
}

// 7º
export function fizzbuzz(inicio, fin) {
    const resultado = []

    for (let i = inicio; i <= fin; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            resultado.push('FizzBuzz')
        } else if (i % 3 === 0) {
            resultado.push('Fizz')
        } else if (i % 5 === 0) {
            resultado.push('Buzz')
        } else {
            resultado.push(i)
        }
    }

    return resultado
}