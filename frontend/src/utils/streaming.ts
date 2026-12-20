import type { StreamingService } from '../types/streaming.ts'

// Ignora ids salvos que saíram da lista: um filtro invisível deixaria o sorteio vazio sem explicação.
export function keepAvailableStreamingIds(selectedIds: number[], services: StreamingService[]): number[] {
  const availableIds = new Set(services.map((service) => service.id))
  return selectedIds.filter((id) => availableIds.has(id))
}

export function findSelectedStreamingServices(services: StreamingService[], selectedIds: number[]): StreamingService[] {
  return services.filter((service) => selectedIds.includes(service.id))
}
