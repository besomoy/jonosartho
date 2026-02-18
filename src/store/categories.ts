import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { categories as seedCategories, divisionsWithDistricts, parties as seedParties, seats as seedSeats } from '../data/mockData'
import type { Category, Party, Seat } from '../types'

export const useCategoriesStore = defineStore('categories', () => {
  const categories = ref<Category[]>([...seedCategories])
  const parties = ref<Party[]>([...seedParties])
  const seats = ref<Seat[]>([...seedSeats])

  const divisions = computed(() => divisionsWithDistricts.map((item) => item.division))

  const getDistrictsByDivision = (division: string) => {
    const found = divisionsWithDistricts.find((item) => item.division === division)
    return found?.districts ?? []
  }

  const getSeatsByDistrict = (district: string) => seats.value.filter((seat) => seat.district === district)

  const addCategory = (payload: Omit<Category, 'id'>) => {
    categories.value.unshift({
      id: `cat-${Date.now()}`,
      ...payload,
    })
  }

  const updateCategory = (id: string, payload: Partial<Category>) => {
    const index = categories.value.findIndex((item) => item.id === id)
    if (index === -1) return
    const current = categories.value[index]!
    categories.value[index] = {
      id: current.id,
      name: payload.name ?? current.name,
      slug: payload.slug ?? current.slug,
      description: payload.description ?? current.description,
      color: payload.color ?? current.color,
      icon: payload.icon ?? current.icon,
    }
  }

  const removeCategory = (id: string) => {
    categories.value = categories.value.filter((item) => item.id !== id)
  }

  const addParty = (payload: Omit<Party, 'id'>) => {
    parties.value.unshift({ id: `party-${Date.now()}`, ...payload })
  }

  const updateParty = (id: string, payload: Partial<Party>) => {
    const index = parties.value.findIndex((item) => item.id === id)
    if (index === -1) return
    const current = parties.value[index]!
    parties.value[index] = {
      id: current.id,
      name: payload.name ?? current.name,
      color: payload.color ?? current.color,
    }
  }

  const removeParty = (id: string) => {
    parties.value = parties.value.filter((item) => item.id !== id)
  }

  const addSeat = (payload: Omit<Seat, 'id'>) => {
    seats.value.unshift({ ...payload, id: Date.now() })
  }

  const updateSeat = (id: number, payload: Partial<Seat>) => {
    const index = seats.value.findIndex((item) => item.id === id)
    if (index === -1) return
    const current = seats.value[index]!
    seats.value[index] = {
      id: current.id,
      seatNumber: payload.seatNumber ?? current.seatNumber,
      name: payload.name ?? current.name,
      division: payload.division ?? current.division,
      district: payload.district ?? current.district,
    }
  }

  const removeSeat = (id: number) => {
    seats.value = seats.value.filter((item) => item.id !== id)
  }

  return {
    categories,
    parties,
    seats,
    divisions,
    getDistrictsByDivision,
    getSeatsByDistrict,
    addCategory,
    updateCategory,
    removeCategory,
    addParty,
    updateParty,
    removeParty,
    addSeat,
    updateSeat,
    removeSeat,
  }
})
