const BASE_URL = "https://app.ticketmaster.com/discovery/v2/events.json";

export async function getEvents() {
  const apiKey = import.meta.env.VITE_TICKETMASTER_API_KEY;

  if (!apiKey) {
    throw new Error("Missing VITE_TICKETMASTER_API_KEY in .env");
  }

  const params = new URLSearchParams({
    apikey: apiKey,
    city: "New York",
    countryCode: "US",
    size: "20",
    sort: "date,asc"
  });

  const response = await fetch(`${BASE_URL}?${params.toString()}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch events: ${response.status}`);
  }

  const data = await response.json();

  return data._embedded?.events || [];
}

export async function getEventById(eventId) {
  const apiKey = import.meta.env.VITE_TICKETMASTER_API_KEY;

  if (!apiKey) {
    throw new Error("Missing VITE_TICKETMASTER_API_KEY in .env");
  }

  if (!eventId) {
    throw new Error("Event ID is required");
  }

  const url = `https://app.ticketmaster.com/discovery/v2/events/${eventId}.json?apikey=${apiKey}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch event: ${response.status}`);
  }

  return await response.json();
}