import { useQuery } from "@tanstack/react-query";
import { getAllTickets, getTickets, type TicketListParams } from "../api/tickets-api";

const POLL_INTERVAL_MS = 10_000;

export const useTickets = (params: TicketListParams) =>
  useQuery({
    queryKey: ["tickets", "list", params],
    queryFn: ({ signal }) => getTickets(params, signal),
    refetchInterval: POLL_INTERVAL_MS,
    refetchOnWindowFocus: true
  });

export const useAllTickets = () =>
  useQuery({
    queryKey: ["tickets", "all"],
    queryFn: ({ signal }) => getAllTickets(signal),
    refetchInterval: POLL_INTERVAL_MS,
    refetchOnWindowFocus: true
  });