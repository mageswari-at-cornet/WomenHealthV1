import { useNavigate } from 'react-router-dom';
import { User, Calendar, ChevronRight } from 'lucide-react';
import type { Patient } from '../../types';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

interface PatientCardProps {
  patient: Patient;
  index: number;
}

export function PatientCard({ patient, index }: PatientCardProps) {
  const navigate = useNavigate();

  const getPhenotypeStyle = (type: string) => {
    switch (type) {
      case 'A': return 'bg-primary-bg border-primary text-primary';
      case 'B': return 'bg-secondary-bg border-secondary text-secondary';
      case 'C': return 'bg-accent-bg border-accent text-accent';
      case 'D': return 'bg-elevated border-theme-strong text-theme-secondary';
      default: return 'bg-elevated border-theme text-theme-secondary';
    }
  };

  const getEndometriosisColor = (percentage: number) => {
    if (percentage >= 70) return 'text-accent';
    if (percentage >= 40) return 'text-secondary';
    return 'text-primary';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      onClick={() => navigate(`/patient/${patient.id}`)}
      className={cn(
        'group bg-card rounded-xl p-4',
        'border border-theme',
        'hover:border-primary hover:shadow-md',
        'cursor-pointer transition-all duration-200'
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-bg flex items-center justify-center">
            <User className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-theme group-hover:text-primary transition-colors">
              {patient.firstName} {patient.lastName}
            </h3>
            <p className="text-sm text-theme-secondary">
              ID: {patient.id} • Age: {patient.age}
            </p>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-theme-muted group-hover:text-primary group-hover:translate-x-1 transition-all" />
      </div>

      {/* PCOS Badge */}
      {patient.pcosPhenotype && (
        <div className="mb-3">
          <span className={cn(
            'inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium border',
            getPhenotypeStyle(patient.pcosPhenotype.classification)
          )}>
            PCOS Type {patient.pcosPhenotype.classification}
          </span>
        </div>
      )}

      {/* Endometriosis Risk */}
      {patient.endometriosisAssessment && (
        <div className="mb-3 p-3 bg-theme-secondary rounded-lg border border-theme">
          <div className="flex items-center justify-between">
            <span className="text-xs text-theme-secondary">Endo Risk</span>
            <span className={cn('text-lg font-bold', getEndometriosisColor(patient.endometriosisAssessment.suspicionPercentage))}>
              {patient.endometriosisAssessment.suspicionPercentage}%
            </span>
          </div>
          <div className="mt-2 h-1.5 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden">
            <div 
              className={cn(
                'h-full rounded-full',
                patient.endometriosisAssessment.suspicionPercentage >= 70 ? 'bg-accent' :
                patient.endometriosisAssessment.suspicionPercentage >= 40 ? 'bg-secondary' : 'bg-primary'
              )}
              style={{ width: `${patient.endometriosisAssessment.suspicionPercentage}%` }}
            />
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center gap-1 text-xs text-theme-secondary pt-3 border-t border-theme">
        <Calendar className="w-3.5 h-3.5" />
        <span>Last visit: {new Date(patient.lastVisit).toLocaleDateString()}</span>
      </div>
    </motion.div>
  );
}
