import db from 'mongoose'
import express from 'express'
import {
    palindromo,
    saludo,
    dadoAleatorio,
    ordenarArray,
    tamanhoTexto
} from './texto.js';
import{ suma, resta, multiplicacion, division, analisarNumeros, modulo, fizzbuzz } from './Math.js'
import{ obterPokemon } from './pokerapi.js'

const app = express()
app.use(express.json())
const port = 3000

app.get('/', (req, res) => {
    res.send('hola mundo')
})

app.post('/holi', (req, res) => {
    const { nombre } = req.body

    if (!nombre) {
        return res.status(400).json({
            error: 'Debes enviar un nombre'
        })
    }

    res.status(200).json({
        mensaje: `hola ${nombre}`
    })
})


///////////////////////////////////////////////////TEXTO/////////////////////////////////////////
// 1. PALINDROMO

app.post('/palindromo', (req, res) => {
    const { palabra } = req.body

    if (!palabra) {
        return res.status(400).json({
            error: 'Debes enviar una palabra'
        })
    }

    const resultado = palindromo(palabra)

    res.status(200).json({
        palindromo: resultado
    })
})

// 2. SALUDAR

app.post('/saludo', (req, res) => {
    const { nombre, apellido } = req.body

    if (!nombre || !apellido) {
        return res.status(400).json({
            error: 'Debes enviar nombre y apellido'
        })
    }

    const mensaje = saludo(nombre, apellido)

    res.status(200).json({
        mensaje: mensaje
    })
})

// DATOS PERSONALES / ALEATORIO

app.post('/datos', (req, res) => {
    const { nombre, apellido, edad, ciudad, profesion } = req.body

    if (!nombre || !apellido || !edad || !ciudad || !profesion) {
        return res.status(400).json({
            error: 'Debes enviar todos los datos personales'
        })
    }

    const datos = [nombre, apellido, edad, ciudad, profesion]
    const resultado = dadoAleatorio(datos)

    res.status(200).json({
        mensaje: `el dato aleatorio es ${resultado}`
    })
})

// 4. ORDENAR ARRAY

app.post('/ordenar', (req, res) => {
    const { numeros} = req.body
    const resultado = ordenarArray(numeros)
    
    res.status(200).json(resultado)

})

// 5. TAMANHO

app.post('/tamanho', (req, res) => {
    const { texto } = req.body

    if (!texto) {
        return res.status(400).json({
            error: 'Debes enviar un texto'
        })
    }

    const resultado = tamanhoTexto(texto)

    res.status(200).json({
        texto: texto,
        tamanho: resultado
    })
})



//////////////////////////////////MATHS/////////////////////////////////////////////


//SUMA

app.post('/suma', (req, res) => {
    const { numero1, numero2 } = req.body

    if (numero1 === undefined || numero2 === undefined) {
        return res.status(400).json({
            error: 'Debes enviar numero1 y numero2'
        })
    }

    const resultado = suma(Number(numero1), Number(numero2))

    res.status(200).json({
        operacion: 'suma',
        numero1: Number(numero1),
        numero2: Number(numero2),
        resultado: resultado
    })
})

//RESTA

app.post('/resta', (req, res) => {
    const { numero3, numero4 } = req.body

    if (numero3 === undefined || numero4 === undefined) {
        return res.status(400).json({
            error: 'Debes enviar numero3 y numero4'
        })
    }

    const resultado = resta(Number(numero3), Number(numero4))

    res.status(200).json({
        operacion: 'resta',
        numero3: Number(numero3),
        numero4: Number(numero4),
        resultado: resultado
    })
})

//MULTIPLICAR

app.post('/multiplicacion', (req, res) => {
    const { numero5, numero6 } = req.body

    if (numero5 === undefined || numero6 === undefined) {
        return res.status(400).json({
            error: 'Debes enviar numero5 y numero6'
        })
    }

    const resultado = multiplicacion(Number(numero5), Number(numero6))

    res.status(200).json({
        operacion: 'multiplicacion',
        numero5: Number(numero5),
        numero6: Number(numero6),
        resultado: resultado
    })
})


//DIVISION

app.post('/division', (req, res) => {
    const { numero7, numero8 } = req.body

    if (numero7 === undefined || numero8 === undefined) {
        return res.status(400).json({
            error: 'Debes enviar numero7 y numero8'
        })
    }

    const resultado = division(Number(numero7), Number(numero8))

    res.status(200).json({
        operacion: 'division',
        numero7: Number(numero7),
        numero8: Number(numero8),
        resultado: resultado
    })
})


//ANALISAR NUMEROS

app.post('/analizarNumeros', (req, res) => {
    const { numeros9 } = req.body

    if (!numeros9 || !Array.isArray(numeros9)) {
        return res.status(400).json({
            error: 'Debes enviar un array llamado numeros9'
        })
    }

    const resultado = analisarNumeros(numeros9)

    res.status(200).json(resultado)
})

//MODULO

app.post('/modulo', (req, res) => {

    const { numero10, numero11 } = req.body

    if (numero10 === undefined || numero11 === undefined) {
        return res.status(400).json({
            error: 'Debes enviar numero10 y numero11'
        })
    }

    if (Number(numero11) === 0) {
        return res.status(400).json({
            error: 'No se puede hacer modulo con 0'
        })
    }

    const resultado = modulo(Number(numero10), Number(numero11))

    res.status(200).json({
        operacion: 'modulo',
        numero10: Number(numero10),
        numero11: Number(numero11),
        resultado: resultado
    })
})


//FIZZBUZZ

app.post('/fizzbuzz', (req, res) => {
    const { inicio, fin } = req.body

    if (inicio === undefined || fin === undefined) {
        return res.status(400).json({
            error: 'Debes enviar inicio y fin'
        })
    }

    if (Number(inicio) > Number(fin)) {
        return res.status(400).json({
            error: 'inicio no puede ser mayor que fin'
        })
    }

    const resultado = fizzbuzz(Number(inicio), Number(fin))

    res.status(200).json({
        operacion: 'fizzbuzz',
        inicio: Number(inicio),
        fin: Number(fin),
        resultado: resultado
    })
})

//////////////////////////////POKEMON/////////////////////////////////////////

//POKERAPI

app.post('/pokemon', async (req, res) => {
    try {
        const { numero } = req.body

        if (numero === undefined) {
            return res.status(400).json({
                error: 'Debes enviar un numero'
            })
        }

        const numeroPokemon = Number(numero)

        if (isNaN(numeroPokemon) || numeroPokemon < 1 || numeroPokemon > 1025) {
            return res.status(400).json({
                error: 'El numero debe estar entre 1 y 1025'
            })
        }

        const pokemon = await obterPokemon(numeroPokemon)

        res.status(200).json({
            numero: numeroPokemon,
            nombre: pokemon.nome,
            sprite: pokemon.sprite
        })

    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
})



app.listen(port, () => {
    console.log(`el servidor arranco en la url http://localhost:${port}`)
})