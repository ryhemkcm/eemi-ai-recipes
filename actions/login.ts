"use server";

import supabase from "@/supabase/client";

export async function login(formData: FormData) {
    const email = formData.get("email") ?? null;
    const password = formData.get("password") ?? null;

    if (!email || !password) {
        return false;
    }

    const { error } = await (await supabase()).auth.signInWithPassword({
        email: email as string,
        password: password as string,
    });

    if (error) {
        console.error(error);
        return false;
    }

    return true;
}