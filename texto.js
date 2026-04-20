export function palindromo(palabra) {
    const textoLimpio = palabra.toLowerCase().replace(/[\W_]/g, '')
    const textoReverso = textoLimpio.split('').reverse().join('')
    return textoLimpio === textoReverso
}

export function saludo(nombre, apellido) {
    return `hola ${nombre} ${apellido}, que tal o teu dia?`
}

export function dadoAleatorio(datos) {
    const indiceAleatorio = Math.floor(Math.random() * datos.length)
    return datos[indiceAleatorio]
}

export function ordenarArray(numeros) {
    const asc = [...numeros].sort((a, b) => b - a)
    const desc =[...numeros].sort((a, b) => a - b)
return {
    ascendente: asc,
    descendente: desc
}
}

export function tamanhoTexto(texto) {
    return texto.length
}