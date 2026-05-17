"use server";

import { createClient } from '@supabase/supabase-js'

export default async function supabase(){
    return createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_KEY!)
}