"use server";

import supabase from "@/supabase/client";

export async function register(formData: FormData) {
    const fullname = formData.get("fullname") as string;
    const address = formData.get("address") as string;
    const goal = formData.get("goal") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!fullname || !address || !goal || !email || !password) {
        return false;
    }

    const client = await supabase();

    const { data, error } = await client.auth.signUp({
        email,
        password,
    });

    if (error || !data.user) {
        console.error(error);
        return false;
    }

    const { error: profileError } = await client.from("profiles").insert({
        id: data.user.id,
        fullname,
        address,
        goal,
    });

    if (profileError) {
        console.error(profileError);
        return false;
    }

    return true;
    }