'use client'

import { useState } from 'react'
import { ShoppingBag, Menu, X, Search } from 'lucide-react'
import { useCart } from '@/app/context/CartContext'

export default function Header() {
  const { totalCount, openCart } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { label: 'Collections', href: '#collections' },
    { label: 'Produits', href: '#produits' },
    { label: 'Paiement', href: '#paiement' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <>
      {/* Announce bar */}
      <div className="bg-chocolate text-gold-light text-center text-xs tracking-[2px] uppercase py-2.5 px-4">
        ✨ Livraison gratuite à Dakar dès 50 000 FCFA &nbsp;|&nbsp; Wave & Orange Money acceptés
      </div>

      <header className="sticky top-0 z-50 bg-white border-b border-beige-mid shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between" style={{height: '72px'}}>
          {/* Logo */}
          <a href="#" className="font-serif text-3xl font-bold tracking-[3px] text-chocolate no-underline">
            Soo<span className="text-rose">wigs</span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex gap-8 items-center">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs tracking-[2px] uppercase text-chocolate font-medium hover:text-rose transition-colors duration-200 no-underline"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-5">
            <button className="text-chocolate hover:text-rose transition-colors" aria-label="Rechercher">
              <Search size={18} />
            </button>
            <button
              onClick={openCart}
              className="relative text-chocolate hover:text-rose transition-colors"
              aria-label="Panier"
            >
              <ShoppingBag size={20} />
              {totalCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-rose text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-sans font-semibold">
                  {totalCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-chocolate"
              aria-label="Menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-beige-mid px-6 py-6 flex flex-col gap-5">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm tracking-[2px] uppercase text-chocolate font-medium hover:text-rose transition-colors no-underline"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>
    </>
  )
}
