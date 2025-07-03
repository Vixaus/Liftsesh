import { createClient } from "@/supabase/server";
import { NextResponse } from "next/server";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ exercise_id: string }> }
) {

    console.log(request.url)

    const { exercise_id } = await params
    const supabase = await createClient()
    
    const { error, data } = await supabase
        .from("exercise_log")
        .select(`
            id,
            exercise_id,
            created_at,
            rep,
            weight,
            note

        `)
        .eq("exercise_id", exercise_id)
        .order("id", {ascending: false})

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
    
    return NextResponse.json({ data })
    
}