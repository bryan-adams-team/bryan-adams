import { createPublicClient } from "./supabase/public";
import type { Show } from "@/types/show";

export async function getUpcomingShows(): Promise<Show[]> {
  const today = new Date().toISOString().slice(0, 10);
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("shows")
    .select(
      "id, date, venue, city, country, sold_out, ticket_url, ticket_source, own_tickets, own_price_text"
    )
    .eq("published", true)
    .gte("date", today)
    .order("date", { ascending: true });

  if (error || !data) {
    console.error("Could not load shows:", error?.message);
    return [];
  }

  return data.map((row) => ({
    id: row.id,
    date: row.date,
    venue: row.venue,
    city: row.city,
    country: row.country,
    soldOut: row.sold_out,
    ticketUrl: row.ticket_url || undefined,
    ticketSource: row.ticket_source || undefined,
    ownTickets: row.own_tickets,
    ownPrice: row.own_price_text || undefined,
  }));
}