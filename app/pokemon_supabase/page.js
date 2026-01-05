/*import { getAllPokemons } from "@/services/pokemonService";

export default async function PokemonSupabasePage() {
    const pokemons = await getAllPokemons();
    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-6 text-center">Liste des Pokémons depuis Supabase</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {pokemons.map((pokemon) => (
                    <div key={pokemon.id_pokedex} className="border rounded-lg p-4 shadow hover:shadow-lg transition-shadow">
                        <h2 className="text-xl font-semibold mb-2">{pokemon.name}</h2>
                        <p className="text-gray-600">Type: {pokemon.type}</p>
                        <p className="text-gray-600">ID Pokédex: {pokemon.id_pokedex}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

*/



import { getAllPokemons } from "@/services/pokemon.Service";

export default async function PokemonSupabasePage() {
    const pokemons = await getAllPokemons();
    return (
        <div >
            <h1>Pokemon supabase</h1>
            <ul> 
                {pokemons.map((pokemon) => (
                <li key={pokemon.id_pokedex}>{pokemon.name}</li>
            ))}
            </ul>

        </div>
    );
}