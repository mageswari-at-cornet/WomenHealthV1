import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { User, Calendar, Activity, Microscope, ClipboardList, Dna, AlertCircle, Stethoscope, Moon, Sun, MessageCircle } from 'lucide-react';
import { getPatientById } from '../data/mockData';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { OverviewTab } from '../components/patient-profile/tabs/OverviewTab';
import { PCOSAnalysisTab } from '../components/patient-profile/tabs/PCOSAnalysisTab';
import { EndometriosisTab } from '../components/patient-profile/tabs/EndometriosisTab';
import { LabResultsTab } from '../components/patient-profile/tabs/LabResultsTab';
import { SymptomsTab } from '../components/patient-profile/tabs/SymptomsTab';
import { ChatSidebar } from '../components/ChatSidebar';
import { useTheme } from '../hooks/useTheme';

const tabs = [
  { id: 'overview', label: 'Overview', icon: User },
  { id: 'pcos', label: 'PCOS Analysis', icon: Dna },
  { id: 'endometriosis', label: 'Endometriosis', icon: AlertCircle },
  { id: 'lab-results', label: 'Lab Results', icon: Microscope },
  { id: 'symptoms', label: 'Symptoms', icon: ClipboardList },
];

export function PatientProfile() {
  const { id } = useParams<{ id: string }>();
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('pcos'); // Default to PCOS Analysis
  const [isChatOpen, setIsChatOpen] = useState(false);

  const patient = getPatientById(id || '');

  if (!patient) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Patient Not Found</h2>
          <p className="text-gray-500 mb-4">The patient you are looking for does not exist.</p>
        </div>
      </div>
    );
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview': return <OverviewTab patient={patient} />;
      case 'pcos': return <PCOSAnalysisTab patient={patient} />;
      case 'endometriosis': return <EndometriosisTab patient={patient} />;
      case 'lab-results': return <LabResultsTab patientId={patient.id} />;
      case 'symptoms': return <SymptomsTab patientId={patient.id} />;
      default: return <PCOSAnalysisTab patient={patient} />;
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 bg-black/80 border-b border-blue-600/30 flex-shrink-0">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center">
                  <Stethoscope className="w-6 h-6 text-white" />
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-2xl font-bold text-white">Fertia</h1>
                </div>
              </div>
              
              <div className="h-8 w-px bg-blue-600/30 hidden md:block" />
              
              <div className="hidden md:block">
                <h2 className="text-xl font-bold text-white">Patient Profile</h2>
                <p className="text-sm text-blue-400">{patient.firstName} {patient.lastName}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button 
                onClick={toggleTheme} 
                className="p-3 rounded-xl bg-black/60 border-2 border-blue-600/50 hover:border-blue-600 transition-all"
              >
                {theme === 'light' ? (
                  <Moon className="w-5 h-5 text-blue-400" />
                ) : (
                  <Sun className="w-5 h-5 text-blue-400" />
                )}
              </button>
              <button 
                onClick={() => setIsChatOpen(!isChatOpen)} 
                className={cn(
                  "flex items-center gap-2 px-4 py-3 rounded-xl border-2 transition-all",
                  isChatOpen 
                    ? "bg-blue-600 border-blue-600 text-white" 
                    : "bg-black/60 border-blue-600/50 text-blue-400 hover:border-blue-600"
                )}
              >
                <MessageCircle className="w-5 h-5" />
                <span className="font-medium">Chat</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area with Fixed Chat */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Scrollable Content Area - adjusts width when chat is open */}
        <div className={cn("flex-1 overflow-y-auto bg-black transition-all duration-300", isChatOpen ? "pr-96" : "")}>
          {/* Patient Info Banner */}
          <div className="px-6 py-6 border-b border-blue-600/20 bg-black/60">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="w-24 h-24 rounded-2xl bg-black flex items-center justify-center border-2 border-blue-600">
                  <User className="w-12 h-12 text-blue-400" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                    <h2 className="text-3xl font-bold text-white">{patient.firstName} {patient.lastName}</h2>
                    <div className="flex items-center gap-2 flex-wrap">
                      {patient.pcosPhenotype && (
                        <span className="px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-full">
                          PCOS Type {patient.pcosPhenotype.classification}
                        </span>
                      )}
                      {patient.endometriosisAssessment && patient.endometriosisAssessment.suspicionPercentage > 40 && (
                        <span className="px-4 py-2 bg-amber-600 text-white text-sm font-bold rounded-full">
                          Endo Risk {patient.endometriosisAssessment.suspicionPercentage}%
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div className="flex items-center gap-2 text-gray-400">
                      <User className="w-4 h-4 text-blue-400" />
                      <span>Age: {patient.age} years</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <Calendar className="w-4 h-4 text-blue-400" />
                      <span>ID: {patient.id}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <Activity className="w-4 h-4 text-blue-400" />
                      <span>BMI: {(patient.weight / ((patient.height / 100) ** 2)).toFixed(1)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <Calendar className="w-4 h-4 text-blue-400" />
                      <span>Last Visit: {new Date(patient.lastVisit).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tab Navigation */}
              <div className="flex gap-2 overflow-x-auto pb-2 mt-6 scrollbar-hide">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={cn(
                        'flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold whitespace-nowrap transition-all duration-300',
                        activeTab === tab.id
                          ? 'bg-blue-600 text-white border-2 border-blue-600'
                          : 'bg-black/60 border-2 border-white/20 text-gray-400 hover:border-blue-600 hover:text-blue-400'
                      )}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Tab Content */}
          <main className={cn("transition-all duration-300", isChatOpen ? "p-4" : "p-6 max-w-7xl mx-auto")}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {renderTabContent()}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>

        {/* Fixed Chat Sidebar - Starts from header */}
        <ChatSidebar isOpen={isChatOpen} />
      </div>
    </div>
  );
}
