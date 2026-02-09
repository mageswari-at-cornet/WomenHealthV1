import { AlertCircle, Stethoscope, Activity, Thermometer } from 'lucide-react';
import type { Patient } from '../../../types';
import { cn } from '../../../lib/utils';
import { motion } from 'framer-motion';

interface EndometriosisTabProps {
  patient: Patient;
}

export function EndometriosisTab({ patient }: EndometriosisTabProps) {
  const assessment = patient.endometriosisAssessment;

  if (!assessment) {
    return (
      <div className="bg-black/60 rounded-2xl p-12 text-center border border-white/10">
        <div className="w-16 h-16 bg-black/60 rounded-full flex items-center justify-center mx-auto mb-4 border border-violet-600">
          <AlertCircle className="w-8 h-8 text-violet-400" />
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">No Assessment Available</h3>
        <p className="text-gray-400">Endometriosis assessment has not been performed for this patient.</p>
      </div>
    );
  }

  const getSuspicionLevel = (percentage: number) => {
    if (percentage >= 70) return { level: 'High Risk', color: '#e11d48', borderColor: 'border-rose-600' };
    if (percentage >= 40) return { level: 'Moderate Risk', color: '#d97706', borderColor: 'border-amber-600' };
    return { level: 'Low Risk', color: '#059669', borderColor: 'border-emerald-600' };
  };

  const suspicion = getSuspicionLevel(assessment.suspicionPercentage);

  return (
    <div className="space-y-6">
      {/* Suspicion Score Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl p-8 text-center border-2 bg-black/60"
        style={{ borderColor: suspicion.color }}
      >
        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
          {/* Score Circle */}
          <div className="relative">
            <svg className="w-40 h-40 transform -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                className="text-gray-700"
              />
              <motion.circle
                cx="80"
                cy="80"
                r="70"
                stroke={suspicion.color}
                strokeWidth="12"
                fill="transparent"
                strokeLinecap="round"
                initial={{ strokeDasharray: "0 440" }}
                animate={{ strokeDasharray: `${(assessment.suspicionPercentage / 100) * 440} 440` }}
                transition={{ duration: 1, delay: 0.2 }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.span
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="text-5xl font-bold"
                style={{ color: suspicion.color }}
              >
                {assessment.suspicionPercentage}%
              </motion.span>
              <span className="text-sm text-gray-500 mt-1">Suspicion Score</span>
            </div>
          </div>

          {/* Details */}
          <div className="text-left">
            <h3 className="text-2xl font-bold mb-2" style={{ color: suspicion.color }}>
              {suspicion.level}
            </h3>
            <p className="text-gray-400 mb-4 max-w-md">
              Based on clinical presentation, symptom assessment, and risk factor analysis, this patient shows a
              <span className="font-semibold" style={{ color: suspicion.color }}> {suspicion.level.toLowerCase()} </span>
              of having endometriosis.
            </p>
            <div className="flex items-center gap-4">
              <div className="px-4 py-2 bg-black/40 rounded-xl border border-white/10">
                <span className="text-xs text-gray-500 block">Stage</span>
                <span className="font-semibold text-white">{assessment.stage}</span>
              </div>
              <div className="px-4 py-2 bg-black/40 rounded-xl border border-white/10">
                <span className="text-xs text-gray-500 block">Confidence</span>
                <span className="font-semibold text-white">High</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Risk Factors */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-black/60 rounded-2xl p-6 border border-white/10"
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-blue-600/20 rounded-lg border border-blue-600">
              <Activity className="w-5 h-5 text-blue-400" />
            </div>
            <h3 className="text-lg font-semibold text-white">Risk Factor Analysis</h3>
          </div>

          <div className="space-y-4">
            {assessment.riskFactors.map((factor, index) => (
              <motion.div
                key={factor.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className={cn(
                  'flex items-center justify-between p-4 rounded-xl border-2 transition-all shadow-lg',
                  factor.present
                    ? 'bg-black/60 border-red-900 shadow-red-900/20'
                    : 'bg-black/40 border-white/10'
                )}
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    'w-10 h-10 rounded-lg flex items-center justify-center',
                    factor.present
                      ? 'bg-red-900 text-red-500 font-bold border border-red-800'
                      : 'bg-white/10 text-gray-500'
                  )}>
                    {factor.present ? (
                      <AlertCircle className="w-5 h-5 text-red-700" />
                    ) : (
                      <span className="text-lg">✓</span>
                    )}
                  </div>
                  <div>
                    <p className={cn(
                      'font-medium',
                      factor.present ? 'text-red-400' : 'text-gray-400'
                    )}>
                      {factor.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      Weight: {(factor.weight * 100).toFixed(0)}%
                    </p>
                  </div>
                </div>
                <span className={cn(
                  'px-3 py-1 rounded-full text-xs font-bold',
                  factor.present
                    ? 'bg-red-600 text-black'
                    : 'bg-white/10 text-gray-500'
                )}>
                  {factor.present ? 'Present' : 'Absent'}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Associated Symptoms */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-black/60 rounded-2xl p-6 border border-white/10"
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-violet-600/20 rounded-lg border border-violet-600">
              <Thermometer className="w-5 h-5 text-violet-400" />
            </div>
            <h3 className="text-lg font-semibold text-white">Associated Symptoms</h3>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {assessment.symptoms.map((symptom, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="flex items-center gap-3 p-3 bg-black/40 rounded-xl border border-white/10"
              >
                <div className="w-2 h-2 rounded-full bg-violet-500" />
                <span className="text-gray-300">{symptom}</span>
              </motion.div>
            ))}
          </div>

          {/* Symptom Severity Indicator */}
          <div className="mt-6 p-4 bg-amber-600/10 rounded-xl border border-amber-600">
            <div className="flex items-center gap-2 mb-2">
              <Stethoscope className="w-4 h-4 text-amber-400" />
              <span className="text-sm font-semibold text-white">Clinical Impact</span>
            </div>
            <p className="text-sm text-gray-400">
              Patient reports multiple symptoms consistent with endometriosis. Severity assessment indicates
              <span className="font-semibold text-amber-400"> moderate to high </span>
              impact on quality of life.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
