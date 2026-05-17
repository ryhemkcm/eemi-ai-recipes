"use server";

import supabase from "@/supabase/client";

export async function saveRecipe(data: {
    title: string;
    dishType: string;
    ingredients: string;
    people: number;
    content: string;
}) {
    const client = await supabase();

    const { error } = await client.from("recipes").insert({
        title: data.title,
        dish_type: data.dishType,
        ingredients: data.ingredients,
        people_count: data.people,
        content: data.content,
    });

    if (error) {
        console.error(error);
        return false;
    }

    return true;
}