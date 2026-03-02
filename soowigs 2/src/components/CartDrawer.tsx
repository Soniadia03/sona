'use client'

import { useState } from 'react'
import { X, Trash2, ShoppingBag } from 'lucide-react'
import { useCart } from '@/app/context/CartContext'
import { formatPrice } from '@/app/data/products'
import OrderModal from './OrderModal'

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQty, removeFromCart, totalPrice, totalCount } = useCart()
  const [orderOpen, setOrderOpen] = useState(false)

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 animate-fade-in"
          onClick={closeCart}
        />
      )}

      {/* Drawer */}
      <div
        className={`cart-drawer fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 flex flex-col shadow-2xl ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-7 py-6 border-b border-beige-mid">
          <h3 className="font-serif text-2xl text-chocolate">Mon Panier</h3>
          <button onClick={closeCart} className="text-chocolate/60 hover:text-chocolate transition-colors">
            <X size={22} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-7 py-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-chocolate/40 gap-4">
              <ShoppingBag size={48} strokeWidth={1} />
              <p className="text-sm tracking-widest uppercase">Votre panier est vide</p>
            </div>
          ) : (
            <div className="space-y-5">
              {items.map(({ product, qty }) => (
                <div key={product.id} className="flex gap-4 pb-5 border-b border-beige-mid">
                  {/* Thumb */}
                  <div className="w-20 h-24 bg-beige-mid rounded-sm flex items-center justify-center flex-shrink-0">
                    <ShoppingBag size={20} className="text-gold/50" />
                  </div>
                  {/* Info */}
                  <div className="flex-1">
                    <h4 className="font-serif text-base text-chocolate mb-1">{product.name}</h4>
                    <p className="text-rose font-semibold text-sm mb-3">{formatPrice(product.price)}</p>
                    {/* Qty */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQty(product.id, -1)}
                        className="w-7 h-7 border border-beige-dark rounded flex items-center justify-center text-sm hover:bg-beige transition-colors"
                      >
                        −
                      </button>
                      <span className="text-sm font-medium text-chocolate w-5 text-center">{qty}</span>
                      <button
                        onClick={() => updateQty(product.id, 1)}
                        className="w-7 h-7 border border-beige-dark rounded flex items-center justify-center text-sm hover:bg-beige transition-colors"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeFromCart(product.id)}
                        className="ml-2 text-chocolate/30 hover:text-rose transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-7 py-6 border-t border-beige-mid">
            <div className="flex justify-between items-center mb-5">
              <span className="font-sans text-sm tracking-widest uppercase text-chocolate/70">Total</span>
              <span className="font-serif text-xl font-semibold text-chocolate">{formatPrice(totalPrice)}</span>
            </div>
            <button
              onClick={() => { closeCart(); setOrderOpen(true) }}
              className="w-full py-4 bg-chocolate text-white text-xs tracking-[2px] uppercase font-medium font-sans hover:bg-rose transition-colors duration-200"
            >
              Passer la commande
            </button>
            <p className="text-center text-[11px] text-chocolate/40 mt-3 tracking-wide">
              Confirmation par WhatsApp
            </p>
          </div>
        )}
      </div>

      <OrderModal isOpen={orderOpen} onClose={() => setOrderOpen(false)} />
    </>
  )
}
