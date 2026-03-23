"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"
import type { Address } from "./types"

export interface UserProfile {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  createdAt: string
}

export interface SavedAddress extends Address {
  id: string
  label?: string
  isDefault: boolean
}

interface AccountState {
  profile: UserProfile
  addresses: SavedAddress[]
}

interface AccountContextType {
  profile: UserProfile
  addresses: SavedAddress[]
  updateProfile: (updates: Partial<UserProfile>) => void
  addAddress: (address: Omit<SavedAddress, "id">) => void
  updateAddress: (id: string, updates: Partial<SavedAddress>) => void
  deleteAddress: (id: string) => void
  setDefaultAddress: (id: string) => void
}

const defaultProfile: UserProfile = {
  id: "user-1",
  firstName: "Alex",
  lastName: "Thompson",
  email: "alex.thompson@email.com",
  phone: "+1 (555) 123-4567",
  createdAt: "2025-06-15T10:00:00Z",
}

const defaultAddresses: SavedAddress[] = [
  {
    id: "addr-1",
    label: "Home",
    firstName: "Alex",
    lastName: "Thompson",
    address1: "123 Park Avenue",
    address2: "Apt 4B",
    city: "New York",
    state: "NY",
    zip: "10001",
    country: "United States",
    phone: "+1 (555) 123-4567",
    isDefault: true,
  },
  {
    id: "addr-2",
    label: "Office",
    firstName: "Alex",
    lastName: "Thompson",
    address1: "456 Madison Avenue",
    address2: "Floor 12",
    city: "New York",
    state: "NY",
    zip: "10022",
    country: "United States",
    phone: "+1 (555) 987-6543",
    isDefault: false,
  },
]

const STORAGE_KEY = "haus-account-store"

const AccountContext = createContext<AccountContextType | undefined>(undefined)

export function AccountProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AccountState>({
    profile: defaultProfile,
    addresses: defaultAddresses,
  })
  const [isHydrated, setIsHydrated] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        setState(parsed)
      } catch {
        // Use defaults if parsing fails
      }
    }
    setIsHydrated(true)
  }, [])

  // Save to localStorage on changes
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    }
  }, [state, isHydrated])

  const updateProfile = (updates: Partial<UserProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...updates },
    }))
  }

  const addAddress = (address: Omit<SavedAddress, "id">) => {
    const newAddress: SavedAddress = {
      ...address,
      id: `addr-${Date.now()}`,
    }
    
    setState((prev) => {
      // If this is the first address or marked as default, update others
      const updatedAddresses = newAddress.isDefault
        ? prev.addresses.map((a) => ({ ...a, isDefault: false }))
        : prev.addresses
      
      return {
        ...prev,
        addresses: [...updatedAddresses, newAddress],
      }
    })
  }

  const updateAddress = (id: string, updates: Partial<SavedAddress>) => {
    setState((prev) => {
      let addresses = prev.addresses.map((addr) =>
        addr.id === id ? { ...addr, ...updates } : addr
      )
      
      // If setting as default, unset others
      if (updates.isDefault) {
        addresses = addresses.map((addr) =>
          addr.id === id ? addr : { ...addr, isDefault: false }
        )
      }
      
      return { ...prev, addresses }
    })
  }

  const deleteAddress = (id: string) => {
    setState((prev) => {
      const filtered = prev.addresses.filter((addr) => addr.id !== id)
      
      // If we deleted the default, set first remaining as default
      const hasDefault = filtered.some((a) => a.isDefault)
      if (!hasDefault && filtered.length > 0) {
        filtered[0].isDefault = true
      }
      
      return { ...prev, addresses: filtered }
    })
  }

  const setDefaultAddress = (id: string) => {
    setState((prev) => ({
      ...prev,
      addresses: prev.addresses.map((addr) => ({
        ...addr,
        isDefault: addr.id === id,
      })),
    }))
  }

  return (
    <AccountContext.Provider
      value={{
        profile: state.profile,
        addresses: state.addresses,
        updateProfile,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
      }}
    >
      {children}
    </AccountContext.Provider>
  )
}

export function useAccount() {
  const context = useContext(AccountContext)
  if (!context) {
    throw new Error("useAccount must be used within an AccountProvider")
  }
  return context
}
