import { useState } from 'react'
import { STREAMINGS_STORAGE_KEY } from '../constants/storage.ts'
import type { StreamingService } from '../types/streaming.ts'
import { toggleItem } from '../utils/arrays.ts'
import { getDataOrDefault } from '../utils/asyncState.ts'
import { findSelectedStreamingServices, keepAvailableStreamingIds } from '../utils/streaming.ts'
import { isFiniteNumberArray } from '../utils/typeGuards.ts'
import { useStoredState } from './useStoredState.ts'
import { useStreamingServices } from './useStreamingServices.ts'

const NO_STREAMINGS: number[] = []

export interface StreamingFilter {
  services: StreamingService[]
  selectedIds: number[]
  selectedServices: StreamingService[]
  isDialogOpen: boolean
  toggleService: (serviceId: number) => void
  clearSelection: () => void
  openDialog: () => void
  closeDialog: () => void
}

export function useStreamingFilter(): StreamingFilter {
  const servicesState = useStreamingServices()
  const [storedIds, setStoredIds] = useStoredState(STREAMINGS_STORAGE_KEY, isFiniteNumberArray, NO_STREAMINGS)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const services = getDataOrDefault(servicesState, [])
  const selectedIds = keepAvailableStreamingIds(storedIds, services)

  function toggleService(serviceId: number): void {
    setStoredIds(toggleItem(selectedIds, serviceId))
  }

  function clearSelection(): void {
    setStoredIds(NO_STREAMINGS)
  }

  function openDialog(): void {
    setIsDialogOpen(true)
  }

  function closeDialog(): void {
    setIsDialogOpen(false)
  }

  return {
    services,
    selectedIds,
    selectedServices: findSelectedStreamingServices(services, selectedIds),
    isDialogOpen,
    toggleService,
    clearSelection,
    openDialog,
    closeDialog,
  }
}
