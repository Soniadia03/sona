'use client'

import { CartProvider } from '@/app/context/CartContext'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CartDrawer from '@/components/CartDrawer'
import ProductCard from '@/components/ProductCard'
import { products, collections, formatPrice } from '@/app/data/products'
import { MapPin, Truck, Star, Shield, CreditCard, Smartphone, Building2, Package } from 'lucide-react'

export default function Home() {
  return (
    <CartProvider>
      <Header />
      <CartDrawer />
      <main>
        <Hero />
        <TrustBar />
        <Collections />
        <Products />
        <BannerStrip />
        <HowItWorks />
        <PaymentSection />
        <ContactSection />
      </main>
      <Footer />
    </CartProvider>
  )
}

/* ─── HERO ─── */
function Hero() {
  return (
    <section className="min-h-[90vh] flex items-center justify-center text-center px-6 py-20 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #fce8f0 0%, #f9f3ee 50%, #f2e0d0 100%)' }}>
      {/* Dot pattern */}
      <div className="absolute inset-0 opacity-5"
        style={{ backgroundImage: 'radial-gradient(circle, #c9a96e 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="relative z-10 max-w-3xl animate-fade-up">
        <span className="inline-block bg-gold text-white text-[11px] tracking-[3px] uppercase px-6 py-2 rounded-full mb-7">
          ✦ Perruques Mèches Premium · Dakar ✦
        </span>
        <h1 className="font-serif text-5xl md:text-7xl font-light text-chocolate leading-[1.08] mb-6">
          Votre couronne,<br />
          <em className="text-rose not-italic">votre identité.</em>
        </h1>
        <p className="text-base text-chocolate/70 leading-relaxed mb-10 max-w-lg mx-auto">
          Perruques mèches sur mesure, cheveux naturels & extensions premium.<br />
          Livraison rapide à Sicap Foire & partout à Dakar.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a href="#produits" className="btn-dark">Découvrir la collection</a>
          <a href="https://wa.me/221XXXXXXXX" className="btn-outline" target="_blank" rel="noopener noreferrer">
            Commander via WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}

/* ─── TRUST BAR ─── */
function TrustBar() {
  const items = [
    { icon: <Truck size={18} />, label: 'Livraison Dakar' },
    { icon: <Star size={18} />, label: 'Qualité Premium' },
    { icon: <Smartphone size={18} />, label: 'Wave & Orange Money' },
    { icon: <MapPin size={18} />, label: 'Sicap Foire, Dakar' },
    { icon: <Shield size={18} />, label: 'Commande Sécurisée' },
  ]
  return (
    <div className="bg-beige border-y border-beige-mid py-6 px-6 flex justify-center gap-10 flex-wrap">
      {items.map(({ icon, label }) => (
        <div key={label} className="flex items-center gap-3 text-chocolate/70 text-xs tracking-[1.5px] uppercase">
          <span className="text-gold">{icon}</span>
          {label}
        </div>
      ))}
    </div>
  )
}

/* ─── COLLECTIONS ─── */
function Collections() {
  const gradients = [
    'from-pink-100 to-rose/30',
    'from-amber-50 to-gold/30',
    'from-beige-mid to-beige-dark',
    'from-rose/20 to-chocolate/20',
  ]
  return (
    <section className="py-20 px-6 bg-white" id="collections">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="section-label">Nos Collections</span>
          <h2 className="section-title">Chaque style raconte<br />une histoire</h2>
          <p className="text-chocolate/60 text-sm leading-relaxed max-w-md mx-auto">
            Des perruques mèches soigneusement confectionnées pour sublimer votre beauté.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {collections.map((col, i) => (
            <div key={col.id}
              className="relative rounded-sm overflow-hidden cursor-pointer group"
              style={{ aspectRatio: '3/4' }}>
              <div className={`absolute inset-0 bg-gradient-to-br ${gradients[i]} group-hover:scale-105 transition-transform duration-500`} />
              <div className="absolute inset-0 bg-gradient-to-t from-chocolate/70 via-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-center">
                <h3 className="font-serif text-white text-lg leading-tight mb-2">{col.name}</h3>
                {col.comingSoon ? (
                  <span className="text-gold-light text-[10px] tracking-[2px] uppercase border-b border-gold-light pb-0.5">
                    Bientôt →
                  </span>
                ) : (
                  <a href="#produits" className="text-gold-light text-[10px] tracking-[2px] uppercase border-b border-gold-light pb-0.5 no-underline">
                    Voir →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── PRODUCTS ─── */
function Products() {
  return (
    <section className="py-20 px-6 bg-beige" id="produits">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <span className="section-label">Nouveautés</span>
            <h2 className="section-title mb-0">Nos meilleures perruques</h2>
          </div>
          <a href="#contact" className="text-xs tracking-[2px] uppercase text-chocolate border-b border-chocolate pb-0.5 no-underline hover:text-rose hover:border-rose transition-colors">
            Voir tout →
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── BANNER ─── */
function BannerStrip() {
  return (
    <div className="py-20 px-6 text-center text-white"
      style={{ background: 'linear-gradient(120deg, #c85a7a, #f2a7bb 50%, #c9a96e)' }}>
      <h2 className="font-serif text-4xl md:text-5xl font-light mb-4">
        Commande sur mesure<br />disponible ✦
      </h2>
      <p className="text-white/85 mb-8 text-base">Tu veux un style personnalisé ? On s'en occupe !</p>
      <a
        href="https://wa.me/221XXXXXXXX?text=Bonjour%20Soowigs%2C%20commande%20sur%20mesure"
        target="_blank" rel="noopener noreferrer"
        className="inline-block bg-white text-gold font-sans text-xs tracking-[2px] uppercase font-medium px-10 py-4 hover:bg-beige transition-colors no-underline"
      >
        Commander sur mesure
      </a>
    </div>
  )
}

/* ─── HOW IT WORKS ─── */
function HowItWorks() {
  const steps = [
    { icon: '🔍', title: '1. Choisir', desc: 'Parcourez notre catalogue et sélectionnez votre perruque.' },
    { icon: '🛒', title: '2. Commander', desc: 'Ajoutez au panier ou commandez via WhatsApp.' },
    { icon: '📱', title: '3. Payer', desc: 'Wave, Orange Money, PayDunya ou à la livraison.' },
    { icon: '📦', title: '4. Recevoir', desc: 'Livraison rapide à Dakar. Emballage soigné.' },
  ]
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <span className="section-label">Comment ça marche</span>
          <h2 className="section-title">Commander chez Soowigs,<br />c'est simple</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {steps.map(step => (
            <div key={step.title} className="text-center">
              <div className="w-16 h-16 rounded-full bg-beige border-2 border-gold-light flex items-center justify-center text-2xl mx-auto mb-5">
                {step.icon}
              </div>
              <h4 className="font-serif text-lg text-chocolate mb-2">{step.title}</h4>
              <p className="text-xs text-chocolate/60 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── PAYMENT ─── */
function PaymentSection() {
  const methods = [
    { icon: <CreditCard size={28} />, name: 'Wave', desc: 'Paiement instantané', color: 'text-amber-500' },
    { icon: <Smartphone size={28} />, name: 'Orange Money', desc: 'Mobile money', color: 'text-orange-500' },
    { icon: <CreditCard size={28} />, name: 'PayTech / PayDunya', desc: 'Paiement en ligne', color: 'text-green-600' },
    { icon: <Building2 size={28} />, name: 'Virement Bancaire', desc: 'IBAN disponible', color: 'text-blue-600' },
    { icon: <Package size={28} />, name: 'À la livraison', desc: 'Dakar uniquement', color: 'text-gold' },
  ]
  return (
    <section className="py-20 px-6 bg-beige text-center" id="paiement">
      <span className="section-label">Modes de paiement</span>
      <h2 className="section-title">Payez comme vous voulez</h2>
      <p className="text-chocolate/60 text-sm mb-10 max-w-md mx-auto">
        Tous les moyens de paiement populaires au Sénégal.
      </p>
      <div className="flex flex-wrap gap-4 justify-center max-w-3xl mx-auto">
        {methods.map(m => (
          <div key={m.name} className="bg-white rounded-sm px-7 py-5 shadow-sm flex items-center gap-4 min-w-[200px]">
            <span className={m.color}>{m.icon}</span>
            <div className="text-left">
              <strong className="font-serif text-base text-chocolate block">{m.name}</strong>
              <span className="text-xs text-chocolate/50">{m.desc}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─── CONTACT ─── */
function ContactSection() {
  return (
    <section className="py-20 px-6 bg-chocolate text-center" id="contact">
      <span className="section-label" style={{ color: '#e8d4a8' }}>Nous trouver</span>
      <h2 className="font-serif text-4xl md:text-5xl font-light text-white mb-4">Contactez Soowigs</h2>
      <p className="text-white/60 mb-12 max-w-md mx-auto">
        Une question ? Une commande spéciale ? On vous répond rapidement 💗
      </p>

      <div className="flex flex-wrap gap-5 justify-center max-w-3xl mx-auto mb-12">
        {[
          { icon: '📍', title: 'Adresse', content: 'Sicap Foire, près de la\nDibiterie Koromack Faye\nDakar, Sénégal', href: null },
          { icon: '📸', title: 'Instagram', content: '@soowigs', href: 'https://instagram.com/soowigs' },
          { icon: '💬', title: 'WhatsApp', content: '+221 XX XXX XX XX', href: 'https://wa.me/221XXXXXXXX' },
        ].map(card => (
          <div key={card.title} className="bg-white/8 border border-white/12 rounded-sm px-8 py-7 min-w-[200px]"
            style={{ background: 'rgba(255,255,255,0.07)', borderColor: 'rgba(255,255,255,0.12)' }}>
            <div className="text-2xl mb-3">{card.icon}</div>
            <h4 className="text-white text-[11px] tracking-[2px] uppercase mb-2">{card.title}</h4>
            {card.href ? (
              <a href={card.href} target="_blank" rel="noopener noreferrer"
                className="text-gold-light text-sm no-underline hover:text-white transition-colors" style={{ whiteSpace: 'pre-line' }}>
                {card.content}
              </a>
            ) : (
              <p className="text-gold-light text-sm" style={{ whiteSpace: 'pre-line' }}>{card.content}</p>
            )}
          </div>
        ))}
      </div>

      <a
        href="https://wa.me/221XXXXXXXX?text=Bonjour%20Soowigs%20💗%20Je%20voudrais%20commander"
        target="_blank" rel="noopener noreferrer"
        className="inline-flex items-center gap-3 bg-[#25d366] text-white px-11 py-5 rounded-full text-sm tracking-[2px] uppercase font-sans font-medium no-underline hover:bg-[#1ebe5b] transition-colors"
        style={{ boxShadow: '0 4px 20px rgba(37,211,102,0.3)' }}
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        Commander sur WhatsApp
      </a>
    </section>
  )
}
