import SimpleHeader from '../components/SimpleHeader';
import SimpleFooter from '../components/SimpleFooter';

export default function ContattiPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <SimpleHeader />
      
      <main className="flex-1">
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Contatti</h1>
            <div className="h-1 w-24 bg-white mb-8"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Informazioni di contatto */}
              <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
                <h2 className="text-2xl font-bold text-white mb-4">Informazioni di Contatto</h2>
                <div className="h-1 w-16 bg-white mb-6"></div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Email</h3>
                    <p className="text-white text-opacity-90">premioaniellodevita@libero.it</p>
                    <p className="text-white text-opacity-90">statale_18@libero.it</p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Telefono</h3>
                    <p className="text-white text-opacity-90">333 8267216</p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Indirizzo</h3>
                    <p className="text-white text-opacity-90">
                      STATALE 18 ETS<br />
                      VIA MUNICIPIO 47 - 84060<br />
                      MOIO DELLA CIVITELLA (SA)
                    </p>
                  </div>
                </div>
                
                <div className="mt-8">
                  <h3 className="text-lg font-semibold text-white mb-2">Social</h3>
                  <div className="flex space-x-4">
                    <a
                      href="https://www.facebook.com/profile.php?id=100057712250079"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-white hover:underline"
                    >
                      <span className="sr-only">Facebook</span>
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fillRule="evenodd"
                          d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
              
              {/* Form di contatto */}
              <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
                <h2 className="text-2xl font-bold text-white mb-4">Contattaci</h2>
                <div className="h-1 w-16 bg-white mb-6"></div>
                
                <form className="space-y-4">
                  <div>
                    <label htmlFor="nome" className="block text-white text-opacity-90 mb-1">Nome *</label>
                    <input
                      type="text"
                      id="nome"
                      name="nome"
                      required
                      className="w-full bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg px-4 py-2 text-white"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-white text-opacity-90 mb-1">Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg px-4 py-2 text-white"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="oggetto" className="block text-white text-opacity-90 mb-1">Oggetto</label>
                    <input
                      type="text"
                      id="oggetto"
                      name="oggetto"
                      className="w-full bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg px-4 py-2 text-white"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="messaggio" className="block text-white text-opacity-90 mb-1">Messaggio *</label>
                    <textarea
                      id="messaggio"
                      name="messaggio"
                      rows="5"
                      required
                      className="w-full bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg px-4 py-2 text-white"
                    ></textarea>
                  </div>
                  
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="bg-white text-festival-orange font-bold py-2 px-6 rounded-lg hover:bg-opacity-90 transition-all"
                    >
                      Invia Messaggio
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
        
        {/* Staff Section */}
        <section className="py-16 bg-black bg-opacity-10">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-2 text-center">Staff</h2>
            <div className="h-1 w-16 bg-white mx-auto mb-10"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-2">Produttore Artistico</h3>
                <p className="text-white text-opacity-90">Lillo De Marco</p>
                <p className="text-white text-opacity-80">Tel: 333-8267216</p>
              </div>
              
              <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-2">Direttore Artistico</h3>
                <p className="text-white text-opacity-90">Cristofaro</p>
                <p className="text-white text-opacity-80">Tel: 349-0103126</p>
              </div>
              
              <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-2">Direttore Orchestra</h3>
                <p className="text-white text-opacity-90">Umberto Elia</p>
                <p className="text-white text-opacity-80">Tel: 339-1087811</p>
              </div>
              
              <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-2">Segreteria</h3>
                <p className="text-white text-opacity-90">Luisa Rizzo</p>
                <p className="text-white text-opacity-80">Tel: 340-4647802</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <SimpleFooter />
    </div>
  );
}
