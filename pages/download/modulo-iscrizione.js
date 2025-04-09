import SimpleHeader from '../../components/SimpleHeader';
import SimpleFooter from '../../components/SimpleFooter';
import Link from 'next/link';

export default function ModuloIscrizionePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <SimpleHeader />
      
      <main className="flex-1">
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Modulo di Iscrizione</h1>
            <div className="h-1 w-24 bg-white mb-8"></div>
            
            <div className="max-w-3xl">
              <p className="text-xl text-white text-opacity-90 mb-8">
                Scarica il modulo di iscrizione per partecipare all'edizione 2024 del Premio Aniello De Vita.
              </p>
            </div>
            
            <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-8 max-w-4xl">
              <h2 className="text-2xl font-bold text-white mb-4">Come partecipare</h2>
              
              <ol className="list-decimal list-inside text-white text-opacity-90 space-y-4 ml-4 mb-8">
                <li>Scarica il modulo di iscrizione cliccando sul pulsante qui sotto.</li>
                <li>Compila tutti i campi richiesti nel modulo.</li>
                <li>Allega il materiale richiesto (demo audio/video, foto, biografia).</li>
                <li>Invia il tutto all'indirizzo email: premioaniellodevita@libero.it</li>
                <li>Attendi la conferma di iscrizione da parte della segreteria organizzativa.</li>
              </ol>
              
              <div className="bg-white bg-opacity-10 rounded-lg p-6 mb-8 border border-white border-opacity-20">
                <h3 className="text-xl font-bold text-white mb-3">Informazioni importanti</h3>
                <ul className="list-disc list-inside text-white text-opacity-90 space-y-2 ml-4">
                  <li>Termine ultimo per le iscrizioni: 15 Novembre 2024</li>
                  <li>Età minima per la partecipazione: 16 anni</li>
                  <li>È possibile partecipare sia come solisti che come gruppo</li>
                  <li>La partecipazione è gratuita</li>
                </ul>
              </div>
              
              <div className="text-center">
                <button
                  className="bg-white text-festival-orange font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition-all"
                  onClick={() => alert('Download del modulo di iscrizione in corso...')}
                >
                  Scarica Modulo di Iscrizione
                </button>
                
                <p className="text-white text-opacity-60 text-sm mt-4">
                  Formato: PDF, dimensione: 520KB
                </p>
              </div>
            </div>
          </div>
        </section>
        
        {/* FAQ Section */}
        <section className="py-16 bg-black bg-opacity-10">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-white mb-2 text-center">Domande Frequenti</h2>
            <div className="h-1 w-16 bg-white mx-auto mb-10"></div>
            
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-2">Chi può partecipare al Premio Aniello De Vita?</h3>
                <p className="text-white text-opacity-90">
                  Possono partecipare tutti i musicisti, cantanti e interpreti della musica tradizionale cilentana,
                  sia come solisti che come gruppi, che abbiano compiuto 16 anni.
                </p>
              </div>
              
              <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-2">La partecipazione è gratuita?</h3>
                <p className="text-white text-opacity-90">
                  Sì, la partecipazione al Premio Aniello De Vita è completamente gratuita.
                </p>
              </div>
              
              <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-2">Che tipo di brani posso presentare?</h3>
                <p className="text-white text-opacity-90">
                  È possibile presentare sia brani originali che reinterpretazioni di brani tradizionali,
                  purché siano legati alla tradizione musicale cilentana.
                </p>
              </div>
              
              <div className="bg-black bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-2">Come avviene la selezione dei finalisti?</h3>
                <p className="text-white text-opacity-90">
                  Una giuria composta da esperti del settore selezionerà i finalisti in base al materiale inviato.
                  I finalisti saranno invitati a esibirsi dal vivo durante la serata finale del Premio.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <SimpleFooter />
    </div>
  );
}
