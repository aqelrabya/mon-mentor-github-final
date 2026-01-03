
import React, { useState } from 'react';

interface Step {
  title: string;
  description: string;
  icon: string;
  details: string[];
}

const STEPS: Step[] = [
  {
    title: "1. Télécharger ton code",
    description: "Récupérer les fichiers de Google AI Studio.",
    icon: "fa-download",
    details: [
      "Clique sur l'icône de téléchargement/export en haut de Google AI Studio.",
      "Extrais le fichier ZIP dans un nouveau dossier sur ton PC.",
      "Ouvre ce dossier avec VS Code."
    ]
  },
  {
    title: "2. Créer un dépôt GitHub",
    description: "Mettre ton code dans le cloud.",
    icon: "fa-github",
    details: [
      "Va sur github.com et clique sur 'New Repository'.",
      "Nomme-le 'mon-mentor-github' et garde-le en Public ou Privé.",
      "Suis les instructions pour faire ton premier 'git push' depuis ton PC."
    ]
  },
  {
    title: "3. Ta Clé API Secrète",
    description: "Le carburant de l'IA.",
    icon: "fa-key",
    details: [
      "Va sur aistudio.google.com/app/apikey.",
      "Génère une clé et COPIE-LA précieusement.",
      "CRUCIAL : Ne la donne à personne et ne l'écris pas directement dans ton code."
    ]
  },
  {
    title: "4. Déployer sur Vercel",
    description: "Rendre ton application accessible via une URL.",
    icon: "fa-cloud-upload-alt",
    details: [
      "Crée un compte gratuit sur vercel.com.",
      "Clique sur 'Add New' -> 'Project' et importe ton dépôt GitHub.",
      "Dans la section 'Environment Variables', ajoute VITE_API_KEY comme nom et colle ta clé comme valeur."
    ]
  },
  {
    title: "5. C'est en ligne !",
    description: "Vérifier que tout fonctionne.",
    icon: "fa-check-circle",
    details: [
      "Vercel va te donner une URL (ex: mon-app.vercel.app).",
      "Ouvre-la, teste le chat.",
      "Félicitations, tu es officiellement un développeur Full-Stack !"
    ]
  }
];

interface DeploymentWizardProps {
  onClose: () => void;
}

const DeploymentWizard: React.FC<DeploymentWizardProps> = ({ onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="bg-indigo-600 p-6 text-white flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold">Assistant de Déploiement</h3>
            <p className="text-indigo-100 text-sm">Étape {currentStep + 1} sur {STEPS.length}</p>
          </div>
          <button onClick={onClose} className="hover:bg-white/10 p-2 rounded-full transition-colors">
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="flex-1 p-8 overflow-y-auto">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center text-3xl">
              <i className={`fas ${STEPS[currentStep].icon}`}></i>
            </div>
            <div>
              <h4 className="text-2xl font-bold text-slate-800">{STEPS[currentStep].title}</h4>
              <p className="text-slate-500">{STEPS[currentStep].description}</p>
            </div>
          </div>

          <div className="space-y-4">
            {STEPS[currentStep].details.map((detail, i) => (
              <div key={i} className="flex gap-4 items-start p-4 bg-slate-50 rounded-xl border border-slate-100">
                <span className="flex-shrink-0 w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                  {i + 1}
                </span>
                <p className="text-slate-700 leading-relaxed">{detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
          <button 
            onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
            disabled={currentStep === 0}
            className="px-6 py-2 text-slate-600 font-bold disabled:opacity-30"
          >
            Précédent
          </button>
          
          <div className="flex gap-2">
            {STEPS.map((_, i) => (
              <div key={i} className={`w-2 h-2 rounded-full ${i === currentStep ? 'bg-indigo-600 w-6' : 'bg-slate-300'} transition-all duration-300`}></div>
            ))}
          </div>

          {currentStep < STEPS.length - 1 ? (
            <button 
              onClick={() => setCurrentStep(prev => prev + 1)}
              className="bg-indigo-600 text-white px-8 py-2 rounded-full font-bold shadow-lg hover:bg-indigo-700 transition-all"
            >
              Suivant
            </button>
          ) : (
            <button 
              onClick={onClose}
              className="bg-green-600 text-white px-8 py-2 rounded-full font-bold shadow-lg hover:bg-green-700 transition-all"
            >
              Terminer
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default DeploymentWizard;
