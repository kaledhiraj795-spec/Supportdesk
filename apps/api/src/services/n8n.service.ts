export const notifyTicketCreated = async (ticket: {
  id: string | number;
  title: string;
  priority: string;
}): Promise<void> => {
  const url = process.env.N8N_WEBHOOK_URL;
  const secret = process.env.N8N_WEBHOOK_SECRET;
  if (!url || !secret) return;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-API-Key": secret },
      body: JSON.stringify({
        ticketId: String(ticket.id),
        title: ticket.title,
        priority: ticket.priority,
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) console.warn(`n8n notification failed: ${res.status}`);
  } catch {
    console.warn("n8n notification failed: not reachable");
  }
};