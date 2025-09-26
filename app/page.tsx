export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-5xl lg:text-6xl font-bold text-black leading-tight">
                La prima app pensata per i tricologi.
              </h1>
              <p className="text-xl text-gray-700 leading-relaxed">
                Gestisci schede cliente, foto e analisi in un'unica piattaforma.
              </p>
              <button className="bg-[#FF6B35] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#e55a2b] transition-colors duration-200">
                Richiedi una demo
              </button>
            </div>
            <div className="flex justify-center">
              <div className="relative w-80 h-[600px] bg-gray-100 rounded-3xl shadow-2xl overflow-hidden">
                <div className="absolute inset-4 bg-white rounded-2xl flex flex-col">
                  <div className="h-16 bg-[#004E89] rounded-t-2xl flex items-center justify-center">
                    <span className="text-white font-semibold">Trikapp</span>
                  </div>
                  <div className="flex-1 p-4 space-y-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h3 className="font-semibold text-sm mb-2">Marco Rossi</h3>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-gray-200 rounded h-20"></div>
                        <div className="bg-gray-200 rounded h-20"></div>
                      </div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h3 className="font-semibold text-sm mb-2">Anna Bianchi</h3>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-gray-200 rounded h-20"></div>
                        <div className="bg-gray-200 rounded h-20"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Funzionalità Principali */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4">
              Tutto quello che serve per la tua attività
            </h2>
            <p className="text-xl text-gray-700">
              Strumenti professionali per tricologi moderni
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            {/* Gestione Schede Cliente */}
            <div className="text-center space-y-6">
              <div className="w-24 h-24 bg-[#FF6B35] rounded-2xl mx-auto flex items-center justify-center">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-black">Gestione schede cliente</h3>
              <p className="text-gray-700">
                Crea e organizza le schede dei tuoi pazienti con dati clinici completi e storia del trattamento.
              </p>
            </div>

            {/* Report Fotografici */}
            <div className="text-center space-y-6">
              <div className="w-24 h-24 bg-[#004E89] rounded-2xl mx-auto flex items-center justify-center">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-black">Report fotografici</h3>
              <p className="text-gray-700">
                Monitora i progressi con foto comparative e documentazione visiva dell'evoluzione del trattamento.
              </p>
            </div>

            {/* Analisi e Monitoraggio */}
            <div className="text-center space-y-6">
              <div className="w-24 h-24 bg-[#FF6B35] rounded-2xl mx-auto flex items-center justify-center">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-black">Analisi e monitoraggio</h3>
              <p className="text-gray-700">
                Accedi a dati e grafici dettagliati per valutare l'efficacia dei trattamenti nel tempo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefici per il Tricologo */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-black">
                Perché scegliere Trikapp
              </h2>
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-[#FF6B35] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-black mb-2">Risparmio di tempo</h3>
                    <p className="text-gray-700">
                      Digitalizza la gestione dei pazienti e riduci il tempo dedicato alla burocrazia.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-[#004E89] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-black mb-2">Fidelizzazione pazienti</h3>
                    <p className="text-gray-700">
                      Offri un servizio professionale e moderno che aumenta la fiducia nei tuoi trattamenti.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-[#FF6B35] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-black mb-2">Organizzazione professionale</h3>
                    <p className="text-gray-700">
                      Tieni tutto sotto controllo in un'unica app con dati sempre aggiornati e accessibili.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center">
              <div className="grid grid-cols-2 gap-4 w-full max-w-md">
                <div className="bg-gray-100 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-[#FF6B35] mb-2">95%</div>
                  <div className="text-sm text-gray-700">Tricologi soddisfatti</div>
                </div>
                <div className="bg-gray-100 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-[#004E89] mb-2">50%</div>
                  <div className="text-sm text-gray-700">Tempo risparmiato</div>
                </div>
                <div className="bg-gray-100 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-[#FF6B35] mb-2">1000+</div>
                  <div className="text-sm text-gray-700">Pazienti gestiti</div>
                </div>
                <div className="bg-gray-100 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-[#004E89] mb-2">24/7</div>
                  <div className="text-sm text-gray-700">Supporto tecnico</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Forte */}
      <section className="py-20 px-4 bg-[#004E89]">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl lg:text-5xl font-bold text-white">
            Inizia a usare Trikapp e semplifica la tua attività di tricologo
          </h2>
          <p className="text-xl text-blue-100">
            Unisciti ai professionisti che hanno già scelto la tecnologia per migliorare i loro risultati.
          </p>
          <button className="bg-[#FF6B35] text-white px-12 py-6 rounded-lg text-xl font-semibold hover:bg-[#e55a2b] transition-colors duration-200">
            Richiedi una demo
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="text-2xl font-bold text-white mb-4">Trikapp</div>
              <p className="text-gray-400 mb-6">
                La tecnologia al servizio della tricologia.
              </p>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">Link Rapidi</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Termini di Servizio</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contatti</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">Contatti</h3>
              <ul className="space-y-2">
                <li className="text-gray-400">info@trikapp.it</li>
                <li className="text-gray-400">+39 02 1234 5678</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 Trikapp. Tutti i diritti riservati.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
