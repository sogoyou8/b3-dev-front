import { supabase } from "@/lib/supabase";

export async function getAllPokemons() {
    try {
        const { data, error } = await supabase
            .from('Pokemon')
            .select('*')
            .order('id_pokedex', { ascending: true });
        if (error) {
            throw new Error(error.message);
        }
        return data;
    } catch (error) {
        console.error('Erreur lors de la récupération des Pokémons:', error.message);
        return [];
    }
}

export async function getPokemonById(id) {
    try {
        const { data, error } = await supabase
            .from('Pokemon')
            .select('*')
            .eq('id_pokedex', id)
            .single();
        if (error) {
            throw new Error(error.message);
        }
        return data;
    } catch (error) {
        console.error('Erreur lors de la récupération des Pokémons:', error.message);
        return [];
    }
}