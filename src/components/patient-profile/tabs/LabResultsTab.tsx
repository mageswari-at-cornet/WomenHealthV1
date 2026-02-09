import { useState } from 'react';
import { FlaskConical, TrendingUp, AlertCircle, CheckCircle2, Calendar, Scan, X, ZoomIn, FileText } from 'lucide-react';
import { getLabResultsByPatientId } from '../../../data/mockData';
import type { LabResult } from '../../../types';
import { cn } from '../../../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface LabResultsTabProps {
  patientId: string;
}

export function LabResultsTab({ patientId }: LabResultsTabProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'hormonal' | 'thyroid' | 'imaging'>('all');
  const [showImageViewer, setShowImageViewer] = useState(false);
  const labResults = getLabResultsByPatientId(patientId);

  const filteredResults = selectedCategory === 'all' || selectedCategory === 'imaging'
    ? labResults 
    : labResults.filter(r => r.category === selectedCategory);

  const getStatusInfo = (status: LabResult['status']) => {
    switch (status) {
      case 'normal': 
        return { 
          bg: 'bg-emerald-500/10', 
          text: 'text-emerald-400', 
          border: 'border-emerald-500/50',
          icon: <CheckCircle2 className="w-5 h-5" />,
          label: 'Normal'
        };
      case 'high': 
      case 'low': 
      case 'critical': 
        return { 
          bg: 'bg-red-500/10', 
          text: 'text-red-400', 
          border: 'border-red-500/50',
          icon: <AlertCircle className="w-5 h-5" />,
          label: 'Abnormal'
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <SummaryCard
          title="Total Tests"
          value={labResults.length}
          icon={<FlaskConical className="w-5 h-5" />}
          color="#3b82f6"
        />
        <SummaryCard
          title="Normal Results"
          value={labResults.filter(r => r.status === 'normal').length}
          icon={<CheckCircle2 className="w-5 h-5" />}
          color="#10b981"
        />
        <SummaryCard
          title="Abnormal Results"
          value={labResults.filter(r => r.status !== 'normal').length}
          icon={<AlertCircle className="w-5 h-5" />}
          color="#dc2626"
        />
        <SummaryCard
          title="Latest Test"
          value={new Date(labResults[0]?.testDate || '').toLocaleDateString()}
          icon={<Calendar className="w-5 h-5" />}
          color="#f59e0b"
        />
      </motion.div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {(['all', 'hormonal', 'thyroid', 'imaging'] as const).map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={cn(
              'px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200 capitalize border-2',
              selectedCategory === category
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-black/60 text-gray-400 border-white/10 hover:border-blue-600 hover:text-blue-400'
            )}
          >
            {category === 'imaging' ? 'Imaging' : category + ' Tests'}
          </button>
        ))}
      </div>

      {/* Test Results Grid - Attractive Cards without Progress Bars */}
      {selectedCategory !== 'imaging' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredResults.map((result, index) => {
            const statusInfo = getStatusInfo(result.status);
            const isHigh = result.value > result.referenceRange.max;
            const isLow = result.value < result.referenceRange.min;
            
            return (
              <motion.div
                key={result.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                className={cn(
                  'rounded-lg border-2 p-2 transition-all duration-300',
                  statusInfo.bg,
                  statusInfo.border,
                  'bg-black/60'
                )}
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <div className={cn(
                      'p-1.5 rounded-lg border',
                      statusInfo.bg,
                      statusInfo.border,
                      statusInfo.text
                    )}>
                      {statusInfo.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">{result.testName}</h4>
                      <p className="text-[10px] text-gray-500">{result.labName}</p>
                    </div>
                  </div>
                  <span className={cn(
                    'px-2 py-0.5 rounded-full text-[10px] font-bold border',
                    statusInfo.bg,
                    statusInfo.text,
                    statusInfo.border
                  )}>
                    {statusInfo.label}
                  </span>
                </div>

                {/* Value Display */}
                <div className="flex items-baseline gap-2">
                  <span className={cn(
                    'text-2xl font-bold',
                    statusInfo.text
                  )}>
                    {result.value}
                  </span>
                  <span className="text-gray-500 text-xs">{result.unit}</span>
                </div>

                {/* Footer */}
                <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-gray-500 capitalize">{result.category}</span>
                  <span className="text-xs text-gray-500">{new Date(result.testDate).toLocaleDateString()}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Pelvic Ultrasound Section */}
      {(selectedCategory === 'all' || selectedCategory === 'imaging') && (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-black/60 rounded-2xl p-6 border border-white/10"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600/20 rounded-lg border border-blue-600">
              <Scan className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Pelvic Ultrasound</h3>
              <p className="text-sm text-gray-500">Transvaginal ultrasound imaging</p>
            </div>
          </div>
          <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500 rounded-full text-xs font-bold">
            Normal
          </span>
        </div>

        {/* Image Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div 
            className="relative group cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-black/40"
            onClick={() => setShowImageViewer(true)}
          >
            <img 
              src="/pelvic.png" 
              alt="Pelvic Ultrasound" 
              className="w-full h-64 object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 px-4 py-2 rounded-full flex items-center gap-2 border border-blue-600">
                <ZoomIn className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-medium text-white">Click to enlarge</span>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-blue-400 mt-0.5" />
              <div>
                <h4 className="font-semibold text-white mb-2">Imaging Summary</h4>
                <div className="space-y-3 text-sm text-gray-400">
                  <p>
                    <span className="font-medium text-white">Uterus:</span> Normal size and shape. Endometrial thickness measures 8mm, consistent with early follicular phase. No intrauterine masses or abnormalities detected.
                  </p>
                  <p>
                    <span className="font-medium text-white">Ovaries:</span> Both ovaries appear normal in size. Right ovary measures 3.2 x 2.1 x 2.0 cm, left ovary measures 3.0 x 2.3 x 1.8 cm. Multiple small follicles (12-15 per ovary) noted peripherally, typical of PCOS morphology.
                  </p>
                  <p>
                    <span className="font-medium text-white">Findings:</span> Presence of polycystic ovarian morphology with 20+ follicles per ovary ( Rotterdam criteria). No free fluid in pelvis. No adnexal masses.
                  </p>
                  <p>
                    <span className="font-medium text-white">Impression:</span> Findings consistent with PCOS. Recommend correlation with clinical symptoms and hormonal profile.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>Date: February 5, 2024</span>
                <span>Technician: Sarah Johnson, RDMS</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
      )}

      {/* Image Viewer Modal */}
      <AnimatePresence>
        {showImageViewer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
            onClick={() => setShowImageViewer(false)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowImageViewer(false)}
                className="absolute -top-12 right-0 p-2 bg-black/80 hover:bg-black border border-blue-600 rounded-full text-blue-400 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              <img 
                src="/pelvic.png" 
                alt="Pelvic Ultrasound - Full View" 
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg border border-blue-600"
              />
              <div className="mt-4 text-center text-white/80 text-sm">
                <p className="font-medium">Pelvic Ultrasound - Transvaginal View</p>
                <p className="text-gray-500 mt-1">Click outside or press X to close</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SummaryCard({ title, value, icon, color }: { 
  title: string; 
  value: string | number; 
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <div className="bg-black/60 rounded-2xl p-5 border border-white/10">
      <div className="flex items-center justify-between mb-3">
        <div 
          className="p-2 rounded-lg border text-black font-bold"
          style={{ backgroundColor: color, borderColor: color }}
        >
          {icon}
        </div>
      </div>
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-bold text-white mt-1">{value}</p>
    </div>
  );
}
