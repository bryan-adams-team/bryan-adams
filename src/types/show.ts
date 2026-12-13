export type Show = {
  id: string;
  date: string; // YYYY-MM-DD
  venue: string;
  city: string;
  country: string;
  soldOut?: boolean;
  ticketUrl?: string; // trusted seller link
  ticketSource?: string; // trusted seller name
  ownTickets?: boolean; // sell on this site (only if authorised)
  ownPrice?: string;
};