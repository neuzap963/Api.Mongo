export async function obterPokemon(numero) {
    const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${numero}`)

    if (!resposta.ok) {
        throw new Error('Pokemon no encontrado')
    }

    const dados = await resposta.json()

    return {
        nome: dados.name,
        sprite: dados.sprites.front_default
    }
}