export default function Footer() {
  return (
    <footer className="bg-[#1a0e0e] text-white/60">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <a href="#" className="font-serif text-3xl font-bold tracking-[3px] text-white no-underline block mb-4">
              Soo<span className="text-rose">wigs</span>
            </a>
            <p className="text-sm leading-relaxed max-w-xs text-white/50">
              Perruques mèches & cheveux naturels de qualité premium. Votre couronne, livrée à Dakar.
            </p>
            <div className="flex gap-3 mt-5">
              {['instagram', 'tiktok', 'whatsapp', 'facebook-f'].map(icon => (
                <a key={icon} href="#"
                  className="w-9 h-9 rounded-full bg-white/8 border border-white/15 flex items-center justify-center text-white hover:bg-rose transition-colors no-underline"
                  style={{background: 'rgba(255,255,255,0.08)'}}>
                  <i className={`fab fa-${icon} text-sm`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h5 className="font-serif text-white text-lg mb-5">Boutique</h5>
            <ul className="space-y-3 text-sm">
              {['Collections', 'Nouveautés', 'Commande sur mesure', 'Boules de cheveux', 'Extensions'].map(item => (
                <li key={item}><a href="#" className="text-white/50 hover:text-gold-light transition-colors no-underline">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-serif text-white text-lg mb-5">Contact</h5>
            <ul className="space-y-3 text-sm text-white/50">
              <li>Sicap Foire, Dakar</li>
              <li>Dibiterie Koromack Faye</li>
              <li><a href="https://wa.me/221XXXXXXXX" className="hover:text-gold-light transition-colors no-underline">+221 XX XXX XX XX</a></li>
              <li><a href="mailto:contact@soowigs.com" className="hover:text-gold-light transition-colors no-underline">contact@soowigs.com</a></li>
              <li><a href="https://instagram.com/soowigs" className="hover:text-gold-light transition-colors no-underline">@soowigs</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/8 pt-7 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-white/30">
          <span>© 2025 Soowigs. Tous droits réservés.</span>
          <span>Fait avec 💗 à Dakar, Sénégal</span>
          <a href="#" className="hover:text-gold-light transition-colors no-underline">Politique de confidentialité</a>
        </div>
      </div>

      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"/>
    </footer>
  )
}
