


export default function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold  text-red-600">Blood Glove</h3>
            <p className="text-sm leading-relaxed">
              Transformando vidas através do fitness com treinos funcionais e acompanhamento especializado.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Planos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <p>
                  Boxe
                </p>
              </li>
              <li>
                <p>
                  Funcional
                </p>
              </li>
              <li>
                <p>
                  Musculação
                </p>
              </li>

            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Suporte</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="https://www.instagram.com/jabs_silva_usa_ofc/" target="_blank" className="hover:text-red-600 transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://wa.me/5575992251548?text=Ol%C3%A1!%20Encontrei%20o%20site%20da%20academia%20e%20gostaria%20de%20saber%20mais%20sobre%20planos%20e%20treinos." target="_blank" className="hover:text-red-600 transition-colors">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Local</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <p>
                  Praça Aquilino de Brito
                </p>
              </li>
              <li>
                <p>
                  Vizinho ao Calçadão
                </p>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Blood Glove Academy. Todos os direitos reservados.</p>
        </div>

      </div>
    </footer>
  )
}
