import { Dna, CheckCircle2, AlertCircle, PieChart as PieChartIcon, Activity } from 'lucide-react';
import type { Patient } from '../../../types';
import { cn } from '../../../lib/utils';
import { motion } from 'framer-motion';
import { 
  PieChart, 
  Pie, 
  Cell,
  ResponsiveContainer,
  Tooltip
} from 'recharts';

interface PCOSAnalysisTabProps {
  patient: Patient;
}

const phenotypeInfo = {
  A: { 
    name: 'Classic PCOS', 
    criteria: ['Hyperandrogenism', 'Ovulation dysfunction', 'PCOS ovaries'],
    description: 'All three Rotterdam criteria present'
  },
  B: { 
    name: 'Hyperandrogenic Anovulatory', 
    criteria: ['Hyperandrogenism', 'Ovulation dysfunction'],
    description: 'Hyperandrogenism with ovulatory dysfunction'
  },
  C: { 
    name: 'Ovulatory PCOS', 
    criteria: ['Hyperandrogenism', 'PCOS ovaries'],
    description: 'Hyperandrogenism with PCO morphology'
  },
  D: { 
    name: 'Non-Hyperandrogenic', 
    criteria: ['Ovulation dysfunction', 'PCOS ovaries'],
    description: 'Ovulatory dysfunction with PCO morphology'
  },
};

export function PCOSAnalysisTab({ patient }: PCOSAnalysisTabProps) {
  const pcosData = patient.pcosPhenotype;

  if (!pcosData) {
    return (
      <div className="rounded-2xl p-12 text-center border border-white/10 bg-black/40">
        <div className="w-16 h-16 rounded-2xl bg-black/60 flex items-center justify-center mx-auto mb-4 border border-blue-600">
          <Dna className="w-8 h-8 text-blue-400" />
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">No PCOS Analysis Available</h3>
        <p className="text-gray-400">PCOS phenotype analysis has not been performed for this patient.</p>
      </div>
    );
  }

  const pieData = [
    { name: 'Type A', value: pcosData.phenotypeA.percentage, key: 'A', fullName: 'Classic PCOS' },
    { name: 'Type B', value: pcosData.phenotypeB.percentage, key: 'B', fullName: 'Hyperandrogenic Anovulatory' },
    { name: 'Type C', value: pcosData.phenotypeC.percentage, key: 'C', fullName: 'Ovulatory PCOS' },
    { name: 'Type D', value: pcosData.phenotypeD.percentage, key: 'D', fullName: 'Non-Hyperandrogenic' },
  ];

  // Type A: Teal, Type B: Blue, Type C: Orange, Type D: Red
  const COLORS = ['#0d9488', '#1e40af', '#f97316', '#dc2626'];

  const phenotypes = [
    { key: 'A', data: pcosData.phenotypeA, info: phenotypeInfo.A },
    { key: 'B', data: pcosData.phenotypeB, info: phenotypeInfo.B },
    { key: 'C', data: pcosData.phenotypeC, info: phenotypeInfo.C },
    { key: 'D', data: pcosData.phenotypeD, info: phenotypeInfo.D },
  ].sort((a, b) => b.data.percentage - a.data.percentage);

  const getColorForKey = (key: string) => {
    const index = ['A', 'B', 'C', 'D'].indexOf(key);
    return COLORS[index];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl p-8 bg-black/60 border border-blue-600"
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-5 h-5 text-blue-400" />
              <span className="text-blue-400 text-sm font-bold uppercase tracking-wider">Analysis Result</span>
            </div>
            <h2 className="text-3xl font-bold text-white mb-1">PCOS Phenotype</h2>
            <p className="text-gray-400 text-sm">Classification based on Rotterdam criteria</p>
          </div>
          <div className="text-right">
            <p className="text-gray-500 text-xs mb-1 font-bold uppercase tracking-wider">Primary Type</p>
            <p className="text-6xl font-bold text-white">{pcosData.classification}</p>
            <p className="text-lg text-blue-400 font-bold">{phenotypes[0].data.percentage}% confidence</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Chart & Summary */}
        <div className="space-y-4">
          {/* Pie Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl p-6 bg-black/60 border border-white/10"
          >
            <div className="flex items-center gap-2 mb-4">
              <PieChartIcon className="w-5 h-5 text-blue-400" />
              <h3 className="text-lg font-semibold text-white">Phenotype Distribution</h3>
            </div>
            
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={true}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={90}
                    fill="#8884d8"
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={COLORS[index % COLORS.length]}
                        stroke="none"
                      />
                    ))}
                  </Pie>
                  <Tooltip 
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="rounded-lg p-4 bg-black/90 border-2 border-blue-600">
                            <p className="font-bold text-white text-base mb-1">{data.fullName}</p>
                            <p className="text-2xl font-bold" style={{ color: getColorForKey(data.key) }}>{data.value}%</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            {/* Legend */}
            <div className="flex flex-wrap justify-center gap-3 mt-4">
              {pieData.map((item, index) => (
                <div key={item.key} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 border border-white/10">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: COLORS[index] }}
                  />
                  <span className="text-xs text-white font-medium">{item.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Rotterdam Criteria Assessment */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-3"
          >
            <h3 className="text-lg font-semibold text-white mb-3">Rotterdam Criteria Assessment</h3>
            
            <div className="space-y-3">
              <CriteriaCardVertical
                title="Hyperandrogenism"
                icon={<AlertCircle className="w-5 h-5" />}
                present={true}
                details={['Elevated testosterone', 'Clinical hirsutism', 'Acne']}
                color="#1e40af"
              />
              <CriteriaCardVertical
                title="Ovulatory Dysfunction"
                icon={<CheckCircle2 className="w-5 h-5" />}
                present={false}
                details={['Irregular cycles', 'Oligomenorrhea', 'Anovulation']}
                color="#1e3a8a"
              />
              <CriteriaCardVertical
                title="Polycystic Ovaries"
                icon={<Dna className="w-5 h-5" />}
                present={true}
                details={['20+ follicles/ovary', 'Ovarian volume >10mL', 'Typical morphology']}
                color="#0d9488"
              />
            </div>
          </motion.div>
        </div>

        {/* Right Column - Phenotype Cards */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-white mb-3">Phenotype Details</h3>
          
          {phenotypes.map((p, index) => {
            const isPrimary = p.key === pcosData.classification;
            const color = getColorForKey(p.key);
            
            return (
              <motion.div
                key={p.key}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + index * 0.1 }}
                className={cn(
                  'rounded-xl p-5 border-2 transition-all duration-300',
                  isPrimary 
                    ? 'bg-black/80 border-blue-600' 
                    : 'bg-black/60 border-white/10 hover:border-white/20'
                )}
              >
                <div className="flex items-start gap-4">
                  <div 
                    className={cn(
                      'w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl flex-shrink-0',
                    )}
                    style={{ 
                      backgroundColor: isPrimary ? color : 'rgba(255,255,255,0.1)',
                      color: isPrimary ? '#000' : color
                    }}
                  >
                    {p.key}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className={cn(
                        'font-bold text-base',
                        isPrimary ? 'text-white' : 'text-gray-300'
                      )}>{p.info.name}</h4>
                      {isPrimary && (
                        <span 
                          className="px-3 py-1 rounded-full text-xs font-bold text-black"
                          style={{ backgroundColor: color }}
                        >
                          PRIMARY
                        </span>
                      )}
                    </div>
                    
                    <p className="text-sm text-gray-500 mb-4">{p.info.description}</p>
                    
                    {/* Progress bar */}
                    <div className="h-3 bg-black/80 rounded-full overflow-hidden border border-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${p.data.percentage}%` }}
                        transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: color }}
                      />
                    </div>
                    <div className="flex justify-between mt-2">
                      <span className="text-xs text-gray-500">Probability</span>
                      <span 
                        className="text-sm font-bold"
                        style={{ color: color }}
                      >{p.data.percentage}%</span>
                    </div>
                  </div>
                </div>

                {/* Criteria tags */}
                <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-white/10">
                  {p.info.criteria.map((criterion, i) => (
                    <span 
                      key={i} 
                      className="px-3 py-1.5 text-xs rounded-full font-bold text-black"
                      style={{ 
                        backgroundColor: isPrimary ? color : 'rgba(255,255,255,0.2)',
                        color: isPrimary ? '#000' : '#fff'
                      }}
                    >
                      {criterion}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

    </div>
  );
}

function CriteriaCard({ 
  title, 
  icon, 
  present, 
  details,
  color
}: { 
  title: string; 
  icon: React.ReactNode; 
  present: boolean; 
  details: string[];
  color: string;
}) {
  return (
    <div 
      className={cn(
        'rounded-xl p-5 border-2',
        present 
          ? 'bg-black/80' 
          : 'bg-black/40 border-white/10'
      )}
      style={present ? { borderColor: color } : {}}
    >
      <div className="flex items-center gap-3 mb-4">
        <div 
          className={cn(
            'p-2 rounded-lg',
            present ? 'text-black font-bold' : 'bg-white/10 text-gray-500'
          )}
          style={present ? { backgroundColor: color } : {}}
        >
          {icon}
        </div>
        <h4 
          className={cn(
            'font-bold text-sm',
            present ? 'text-white' : 'text-gray-500'
          )}
        >
          {title}
        </h4>
        <span 
          className={cn(
            'ml-auto px-3 py-1 text-xs font-bold rounded-full',
            present ? 'text-black' : 'bg-white/10 text-gray-500'
          )}
          style={present ? { backgroundColor: color } : {}}
        >
          {present ? 'PRESENT' : 'ABSENT'}
        </span>
      </div>
      <ul className="space-y-2">
        {details.map((detail, i) => (
          <li key={i} className="text-sm text-gray-400 flex items-center gap-2">
            <div 
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: present ? color : 'rgba(255,255,255,0.2)' }}
            />
            {detail}
          </li>
        ))}
      </ul>
    </div>
  );
}

function CriteriaCardVertical({ 
  title, 
  icon, 
  present, 
  details,
  color
}: { 
  title: string; 
  icon: React.ReactNode; 
  present: boolean; 
  details: string[];
  color: string;
}) {
  return (
    <div 
      className={cn(
        'rounded-xl p-4 border-2',
        present 
          ? 'bg-black/80' 
          : 'bg-black/40 border-white/10'
      )}
      style={present ? { borderColor: color } : {}}
    >
      <div className="flex items-center gap-3 mb-3">
        <div 
          className={cn(
            'p-2 rounded-lg',
            present ? 'text-black font-bold' : 'bg-white/10 text-gray-500'
          )}
          style={present ? { backgroundColor: color } : {}}
        >
          {icon}
        </div>
        <h4 
          className={cn(
            'font-bold text-sm',
            present ? 'text-white' : 'text-gray-500'
          )}
        >
          {title}
        </h4>
        <span 
          className={cn(
            'ml-auto px-3 py-1 text-xs font-bold rounded-full',
            present ? 'text-black' : 'bg-white/10 text-gray-500'
          )}
          style={present ? { backgroundColor: color } : {}}
        >
          {present ? 'PRESENT' : 'ABSENT'}
        </span>
      </div>
      <ul className="space-y-1.5">
        {details.map((detail, i) => (
          <li key={i} className="text-sm text-gray-400 flex items-center gap-2">
            <div 
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: present ? color : 'rgba(255,255,255,0.2)' }}
            />
            {detail}
          </li>
        ))}
      </ul>
    </div>
  );
}
