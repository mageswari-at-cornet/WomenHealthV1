import { useState } from 'react';
import { Activity, Plus } from 'lucide-react';
import { getSymptomsByPatientId } from '../../../data/mockData';
import { cn } from '../../../lib/utils';
import { motion } from 'framer-motion';

interface SymptomsTabProps {
  patientId: string;
}

interface SymptomState {
  id: string;
  name: string;
  category: 'pcos' | 'endometriosis' | 'general';
  present: boolean;
  severity: number;
}

export function SymptomsTab({ patientId }: SymptomsTabProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'pcos' | 'endometriosis' | 'general'>('all');
  const initialSymptoms = getSymptomsByPatientId(patientId);
  
  // Hardcoded symptoms: these 4 are ON, others are OFF
  const activeSymptoms = ['Facial Hair', 'Pelvic Pain', 'Bloating', 'Irregular Periods'];
  
  const [symptoms, setSymptoms] = useState<SymptomState[]>(
    initialSymptoms.map(s => ({
      id: s.id,
      name: s.name,
      category: s.category,
      present: activeSymptoms.includes(s.name),
      severity: s.severity || 5
    }))
  );

  // Sort: present symptoms first
  const filteredSymptoms = (selectedCategory === 'all'
    ? symptoms
    : symptoms.filter(s => s.category === selectedCategory)
  ).sort((a, b) => (b.present ? 1 : 0) - (a.present ? 1 : 0));

  const toggleSymptom = (id: string) => {
    setSymptoms(prev => prev.map(s => 
      s.id === id ? { ...s, present: !s.present } : s
    ));
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'pcos': return '#3b82f6';
      case 'endometriosis': return '#8b5cf6';
      case 'general': return '#f59e0b';
      default: return '#3b82f6';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Symptoms</h2>
          <p className="text-sm text-gray-400 mt-1">
            Toggle symptoms on/off
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-500 transition-colors">
          <Plus className="w-4 h-4" />
          Add
        </button>
      </div>

      {/* Filter */}
      <div className="flex gap-2">
        {(['all', 'pcos', 'endometriosis', 'general'] as const).map((category) => {
          const color = getCategoryColor(category);
          return (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-bold capitalize border-2 transition-all',
                selectedCategory === category
                  ? 'text-black'
                  : 'bg-black/60 text-gray-400 border-white/10 hover:border-blue-600 hover:text-blue-400'
              )}
              style={selectedCategory === category ? { backgroundColor: color, borderColor: color } : {}}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Symptoms - 3 Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {filteredSymptoms.map((symptom) => {
          const categoryColor = getCategoryColor(symptom.category);
          return (
            <div
              key={symptom.id}
              className={cn(
                'bg-black/60 rounded-xl border-2 overflow-hidden transition-all',
                symptom.present 
                  ? 'border-blue-400' 
                  : 'border-white/10 hover:border-white/20'
              )}
            >
              {/* Header with Toggle */}
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div 
                    className={cn(
                      'p-2 rounded-lg transition-colors border',
                      symptom.present 
                        ? 'text-black font-bold' 
                        : 'bg-white/10 text-gray-500 border-white/10'
                    )}
                    style={symptom.present ? { backgroundColor: categoryColor, borderColor: categoryColor } : {}}
                  >
                    <Activity className="w-4 h-4" />
                  </div>
                  <span className={cn(
                    'font-medium',
                    symptom.present ? 'text-white' : 'text-gray-500'
                  )}>
                    {symptom.name}
                  </span>
                </div>
                
                {/* Simple Toggle Switch */}
                <button
                  onClick={() => toggleSymptom(symptom.id)}
                  className={cn(
                    'relative w-12 h-6 rounded-full transition-colors duration-300 focus:outline-none border-2',
                    symptom.present ? 'border-blue-400' : 'border-white/20 bg-black/60'
                  )}
                >
                  <span
                    className={cn(
                      'absolute top-0.5 left-0.5 w-5 h-5 rounded-full shadow-md transition-transform duration-300',
                      symptom.present ? 'translate-x-6 bg-blue-400' : 'translate-x-0 bg-gray-500'
                    )}
                  />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
