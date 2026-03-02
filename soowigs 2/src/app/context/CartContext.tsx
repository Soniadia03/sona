'use client'

import { createContext, useContext, useState, useCallback, ReactNode } from 'react'
import { Product, formatPrice } from '@/app/data/products'

export interface CartItem {
  product: Product
  qty: number
}

interface CartContextType {
  items: CartItem[]
  isOpen: boolean
  totalCount: number
  totalPrice: number
  addToCart: (product: Product) => void
  removeFromCart: (productId: number) => void
  updateQty: (productId: number, delta: number) => void
  openCart: () => void
  closeCart: () => void
  clearCart: () => void
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isOpen, setIsOpen] = useState(false)

  const totalCount = items.reduce((acc, i) => acc + i.qty, 0)
  const totalPrice = items.reduce((acc, i) => acc + i.product.price * i.qty, 0)

  const addToCart = useCallback((product: Product) => {
    setItems(prev => {
      const existing = prev.find(i => i.product.id === product.id)
      if (existing) {
        return prev.map(i => i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      }
      return [...prev, { product, qty: 1 }]
    })
    setIsOpen(true)
  }, [])

  const removeFromCart = useCallback((productId: number) => {
    setItems(prev => prev.filter(i => i.product.id !== productId))
  }, [])

  const updateQty = useCallback((productId: number, delta: number) => {
    setItems(prev => {
      return prev.map(i => {
        if (i.product.id !== productId) return i
        const newQty = i.qty + delta
        return newQty <= 0 ? null : { ...i, qty: newQty }
      }).filter(Boolean) as CartItem[]
    })
  }, [])

  const openCart = () => setIsOpen(true)
  const closeCart = () => setIsOpen(false)
  const clearCart = () => setItems([])

  return (
    <CartContext.Provider value={{
      items, isOpen, totalCount, totalPrice,
      addToCart, removeFromCart, updateQty,
      openCart, closeCart, clearCart
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
