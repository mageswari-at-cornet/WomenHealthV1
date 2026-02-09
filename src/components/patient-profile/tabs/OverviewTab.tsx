import { User, Heart, Baby, Activity, Ruler, Weight } from 'lucide-react';
import type { Patient } from '../../../types';
import { cn } from '../../../lib/utils';
import { motion } from 'framer-motion';

interface OverviewTabProps {
  patient: Patient;
}

export function OverviewTab({ patient }: OverviewTabProps) {
  const containerAnimation = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemAnimation = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={containerAnimation}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Personal Information */}
      <motion.div variants={itemAnimation} className="bg-black/60 rounded-2xl p-6 border border-white/10">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-blue-600/20 rounded-lg border border-blue-600">
            <User className="w-5 h-5 text-blue-400" />
          </div>
          <h3 className="text-lg font-semibold text-white">Personal Information</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <InfoField label="Full Name" value={`${patient.firstName} ${patient.lastName}`} />
          <InfoField label="Patient ID" value={patient.id} />
          <InfoField label="Age" value={`${patient.age} years`} />
          <InfoField label="Gender" value={patient.gender} />
          <InfoField label="Marital Status" value={patient.maritalStatus} />
          <InfoField label="Last Visit" value={new Date(patient.lastVisit).toLocaleDateString()} />
        </div>
      </motion.div>

      {/* Physical Measurements */}
      <motion.div variants={itemAnimation} className="bg-black/60 rounded-2xl p-6 border border-white/10">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-emerald-600/20 rounded-lg border border-emerald-600">
            <Activity className="w-5 h-5 text-emerald-400" />
          </div>
          <h3 className="text-lg font-semibold text-white">Physical Measurements</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-black/40 rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <Weight className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-400">Weight</span>
            </div>
            <p className="text-2xl font-bold text-white">{patient.weight} kg</p>
          </div>

          <div className="bg-black/40 rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <Ruler className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-400">Height</span>
            </div>
            <p className="text-2xl font-bold text-white">{patient.height} cm</p>
          </div>

          <div className="bg-black/40 rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-400">BMI</span>
            </div>
            <p className="text-2xl font-bold text-white">
              {(patient.weight / ((patient.height / 100) ** 2)).toFixed(1)}
            </p>
            <span 
              className="text-xs px-3 py-1 rounded-full font-bold text-black mt-2 inline-block"
              style={{ backgroundColor: getBMIColor(patient.weight, patient.height) }}
            >
              {getBMICategory(patient.weight, patient.height)}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Reproductive History */}
      <motion.div variants={itemAnimation} className="bg-black/60 rounded-2xl p-6 border border-white/10">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-violet-600/20 rounded-lg border border-violet-600">
            <Baby className="w-5 h-5 text-violet-400" />
          </div>
          <h3 className="text-lg font-semibold text-white">Reproductive History</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <InfoField label="Previous Pregnancies" value={patient.pregnancies.toString()} />
          <InfoField label="Miscarriages" value={patient.miscarriages.has ? `${patient.miscarriages.count} miscarriage(s)` : 'None'} />
          <InfoField label="Period Cycle Length" value={`${patient.periodCycleLength} days`} />
          <InfoField label="Period Duration" value={`${patient.periodDuration} days`} />
          <InfoField label="Last Menstrual Period" value={new Date(patient.lastMenstrualPeriod).toLocaleDateString()} />
          <InfoField label="Flow Intensity" value={patient.flowIntensity} />
          <InfoField label="Trying to Conceive" value={patient.tryingToConceive ? 'Yes' : 'No'} highlight={patient.tryingToConceive} />
        </div>
      </motion.div>

      {/* Clinical Summary */}
      <motion.div variants={itemAnimation} className="bg-blue-600/10 rounded-2xl p-6 border-2 border-blue-600">
        <div className="flex items-center gap-3 mb-4">
          <Heart className="w-5 h-5 text-blue-400" />
          <h3 className="text-lg font-semibold text-white">Clinical Summary</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-black/40 rounded-xl p-4 border border-white/10">
            <p className="text-sm text-gray-400 mb-1">PCOS Classification</p>
            <p className="text-xl font-bold text-white">
              {patient.pcosPhenotype ? `Type ${patient.pcosPhenotype.classification}` : 'Not Classified'}
            </p>
          </div>

          <div className="bg-black/40 rounded-xl p-4 border border-white/10">
            <p className="text-sm text-gray-400 mb-1">Endometriosis Risk</p>
            <p className="text-xl font-bold text-white">
              {patient.endometriosisAssessment 
                ? `${patient.endometriosisAssessment.suspicionPercentage}% - ${patient.endometriosisAssessment.stage}`
                : 'Not Assessed'}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function InfoField({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div>
      <p className="text-sm text-gray-400 mb-1">{label}</p>
      <p className={cn(
        'font-medium',
        highlight ? 'text-blue-400 font-bold' : 'text-white'
      )}>
        {value}
      </p>
    </div>
  );
}

function getBMICategory(weight: number, height: number): string {
  const bmi = weight / ((height / 100) ** 2);
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
}

function getBMIColor(weight: number, height: number): string {
  const bmi = weight / ((height / 100) ** 2);
  if (bmi < 18.5) return '#f59e0b';
  if (bmi < 25) return '#10b981';
  if (bmi < 30) return '#f59e0b';
  return '#dc2626';
}
