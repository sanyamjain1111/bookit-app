import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import { ExperienceDetails } from "@/components/experience-details"

export default async function ExperiencePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const { data: experience, error: expError } = await supabase.from("experiences").select("*").eq("id", id).single()

  if (expError || !experience) {
    notFound()
  }

  const { data: slots, error: slotsError } = await supabase
    .from("slots")
    .select("*")
    .eq("experience_id", id)
    .gte("date", new Date().toISOString().split("T")[0])
    .order("date", { ascending: true })
    .order("time", { ascending: true })

  if (slotsError) {
    console.error("[v0] Error fetching slots:", slotsError)
  }

  return <ExperienceDetails experience={experience} slots={slots || []} />
}
