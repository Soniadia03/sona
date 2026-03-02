'use client'

import { Heart, Eye } from 'lucide-react'
import { Product, formatPrice } from '@/app/data/products'
import { useCart } from '@/app/context/CartContext'

const badgeColors: Record<string, string> = {
  'Nouveau': 'bg-gold text-white',
  'Populaire': 'bg-rose text-white',
  'Sur commande': 'bg-chocolate text-white',
  'Bestseller': 'bg-rose-dark text-white',
}

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart()

  return (
    <div className="product-card bg-white rounded-sm overflow-hidden group cursor-pointer">
      {/* Image area */}
      <div className="relative overflow-hidden bg-beige-mid" style={{ aspectRatio: '4/5' }}>
        {/* Placeholder */}
        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-beige-mid to-rose/20">
          <svg className="w-12 h-12 text-gold opacity-40 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-[10px] tracking-[2px] uppercase text-chocolate/40">Photo à venir</span>
        </div>

        {/* Badge */}
        {product.badge && (
          <span className={`absolute top-3 left-3 text-[10px] tracking-[1.5px] uppercase px-2.5 py-1 rounded-sm font-medium ${badgeColors[product.badge]}`}>
            {product.badge}
          </span>
        )}

        {/* Action buttons */}
        <div className="product-actions absolute bottom-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-rose hover:text-white transition-colors"
            title="Favoris"
          >
            <Heart size={15} />
          </button>
          <button
            className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-rose hover:text-white transition-colors"
            title="Aperçu"
          >
            <Eye size={15} />
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <p className="text-gold text-[11px] tracking-[2px] uppercase mb-1">{product.type}</p>
        <h3 className="font-serif text-lg text-chocolate mb-1">{product.name}</h3>
        <p className="text-chocolate/60 text-xs leading-relaxed mb-3 line-clamp-2">{product.description}</p>
        <p className="font-semibold text-chocolate text-base mb-4">{formatPrice(product.price)}</p>
        <button
          onClick={() => addToCart(product)}
          className="w-full py-3 bg-chocolate text-white text-[11px] tracking-[2px] uppercase font-medium font-sans hover:bg-rose transition-colors duration-200"
        >
          Ajouter au panier
        </button>
      </div>
    </div>
  )
}
