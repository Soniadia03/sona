'use client'

import { useState } from 'react'
import { X } from 'lucide-react'
import { useCart } from '@/app/context/CartContext'
import { formatPrice } from '@/app/data/products'

const WHATSAPP_NUMBER = '221XXXXXXXX' // 👈 Remplacer par ton numéro

interface Props {
  isOpen: boolean
  onClose: () => void
}

export default function OrderModal({ isOpen, onClose }: Props) {
  const { items, totalPrice, clearCart } = useCart()
  const [form, setForm] = useState({
    firstName: '', lastName: '', phone: '', address: '', payment: '', message: ''
  })
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }

  const handleSubmit = () => {
    if (!form.firstName || !form.phone || !form.address || !form.payment) {
      setError('Veuillez remplir tous les champs obligatoires (*)')
      return
    }
    const itemsList = items.map(i => `• ${i.product.name} x${i.qty} = ${formatPrice(i.product.price * i.qty)}`).join('%0A')
    const msg = [
      `Bonjour Soowigs 💗`,
      ``,
      `🛍️ Nouvelle commande :`,
      itemsList,
      ``,
      `*Total : ${formatPrice(totalPrice)}*`,
      ``,
      `👤 Client : ${form.firstName} ${form.lastName}`,
      `📱 Tél : ${form.phone}`,
      `📍 Adresse : ${form.address}`,
      `💳 Paiement : ${form.payment}`,
      form.message ? `💬 Note : ${form.message}` : '',
    ].filter(Boolean).join('%0A')

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank')
    clearCart()
    onClose()
    setForm({ firstName: '', lastName: '', phone: '', address: '', payment: '', message: '' })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white w-full max-w-lg rounded-sm max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-8 pt-8 pb-4">
          <div>
            <h2 className="font-serif text-3xl text-chocolate">Finaliser</h2>
            <p className="text-xs text-chocolate/50 tracking-wide mt-1">Confirmation envoyée par WhatsApp</p>
          </div>
          <button onClick={onClose} className="text-chocolate/40 hover:text-chocolate transition-colors">
            <X size={22} />
          </button>
        </div>

        <div className="px-8 pb-8 space-y-4">
          {/* Name row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] tracking-[1.5px] uppercase text-chocolate/60 mb-2">Prénom *</label>
              <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="Fatou"
                className="w-full px-4 py-3 border border-beige-dark bg-beige text-sm text-chocolate rounded-sm outline-none focus:border-rose transition-colors" />
            </div>
            <div>
              <label className="block text-[11px] tracking-[1.5px] uppercase text-chocolate/60 mb-2">Nom</label>
              <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Diallo"
                className="w-full px-4 py-3 border border-beige-dark bg-beige text-sm text-chocolate rounded-sm outline-none focus:border-rose transition-colors" />
            </div>
          </div>

          <div>
            <label className="block text-[11px] tracking-[1.5px] uppercase text-chocolate/60 mb-2">WhatsApp *</label>
            <input name="phone" value={form.phone} onChange={handleChange} type="tel" placeholder="+221 77 XXX XX XX"
              className="w-full px-4 py-3 border border-beige-dark bg-beige text-sm text-chocolate rounded-sm outline-none focus:border-rose transition-colors" />
          </div>

          <div>
            <label className="block text-[11px] tracking-[1.5px] uppercase text-chocolate/60 mb-2">Adresse de livraison *</label>
            <input name="address" value={form.address} onChange={handleChange} placeholder="Quartier, rue, point de repère..."
              className="w-full px-4 py-3 border border-beige-dark bg-beige text-sm text-chocolate rounded-sm outline-none focus:border-rose transition-colors" />
          </div>

          <div>
            <label className="block text-[11px] tracking-[1.5px] uppercase text-chocolate/60 mb-2">Mode de paiement *</label>
            <select name="payment" value={form.payment} onChange={handleChange}
              className="w-full px-4 py-3 border border-beige-dark bg-beige text-sm text-chocolate rounded-sm outline-none focus:border-rose transition-colors">
              <option value="">Choisir un mode de paiement</option>
              <option>Wave</option>
              <option>Orange Money</option>
              <option>PayTech / PayDunya</option>
              <option>Virement bancaire</option>
              <option>Paiement à la livraison</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] tracking-[1.5px] uppercase text-chocolate/60 mb-2">Message (optionnel)</label>
            <textarea name="message" value={form.message} onChange={handleChange} rows={3}
              placeholder="Couleur, taille, instructions spéciales..."
              className="w-full px-4 py-3 border border-beige-dark bg-beige text-sm text-chocolate rounded-sm outline-none focus:border-rose transition-colors resize-none" />
          </div>

          {error && <p className="text-rose text-xs tracking-wide">{error}</p>}

          {/* Total */}
          <div className="flex justify-between items-center py-3 border-t border-beige-mid">
            <span className="text-xs tracking-widest uppercase text-chocolate/60">Total</span>
            <span className="font-serif text-xl text-chocolate font-semibold">{formatPrice(totalPrice)}</span>
          </div>

          <div className="flex gap-3 pt-2">
            <button onClick={onClose}
              className="px-6 py-3 border border-beige-dark text-xs tracking-[1.5px] uppercase text-chocolate/60 hover:bg-beige transition-colors font-sans">
              Annuler
            </button>
            <button onClick={handleSubmit}
              className="flex-1 py-3 bg-[#25d366] text-white text-xs tracking-[2px] uppercase font-medium font-sans hover:bg-[#1ebe5b] transition-colors flex items-center justify-center gap-2">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Confirmer via WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
