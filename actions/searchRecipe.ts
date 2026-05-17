"use server";

import supabase from "@/supabase/client";

export async function searchRecipes(search: string) {
    const client = await supabase();

    const query = search.trim();

    const { data, error } = await client
        .from("recipes")
        .select("*")
        .or(
            `title.ilike.%${query}%,ingredients.ilike.%${query}%,dish_type.ilike.%${query}%`
        )
        .order("created_at", { ascending: false });

    if (error) {
        console.error(error);
        return [];
    }

    return data;
}