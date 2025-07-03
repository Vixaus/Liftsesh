import { createClient } from "@/supabase/server";
import { NextResponse } from "next/server";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ routine_id: string }> }
) {

    console.log(request.url)

    const { routine_id } = await params
    const supabase = await createClient()
    
    const { error, data } = await supabase
        .from("routine")
        .select(`
            id,
            exercise (
            id,
            exercise_name
            )
        `)
        .eq("id", routine_id)
        .order("id", {ascending: true})
    
    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
    
    return NextResponse.json({ data })
    
}