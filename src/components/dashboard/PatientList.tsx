import { useState, useMemo } from 'react';
import { Search, Filter, Grid3X3, List, Plus } from 'lucide-react';
import type { Patient } from '../../types';
import { PatientCard } from './PatientCard';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

interface PatientListProps {
  patients: Patient[];
}

export function PatientList({ patients }: PatientListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterType, setFilterType] = useState<'all' | 'pcos' | 'endometriosis'>('all');

  const filteredPatients = useMemo(() => {
    return patients.filter(patient => {
      const matchesSearch = 
        patient.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        patient.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        patient.id.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesFilter = 
        filterType === 'all' ||
        (filterType === 'pcos' && patient.pcosPhenotype) ||
        (filterType === 'endometriosis' && patient.endometriosisAssessment && patient.endometriosisAssessment.suspicionPercentage > 30);

      return matchesSearch && matchesFilter;
    });
  }, [patients, searchQuery, filterType]);

  const stats = {
    total: patients.length,
    pcos: patients.filter(p => p.pcosPhenotype).length,
    highRiskEndo: patients.filter(p => p.endometriosisAssessment && p.endometriosisAssessment.suspicionPercentage > 50).length,
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Patients', value: stats.total, color: 'primary' },
          { label: 'PCOS Cases', value: stats.pcos, color: 'secondary' },
          { label: 'High Endo Risk', value: stats.highRiskEndo, color: 'accent' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className={cn(
              'rounded-xl p-5 border transition-all duration-200',
              stat.color === 'primary' && 'bg-primary-bg border-primary text-primary',
              stat.color === 'secondary' && 'bg-secondary-bg border-secondary text-secondary',
              stat.color === 'accent' && 'bg-accent-bg border-accent text-accent'
            )}
          >
            <p className={cn(
              'text-sm font-medium',
              stat.color === 'primary' && 'text-primary-dark',
              stat.color === 'secondary' && 'text-secondary-dark',
              stat.color === 'accent' && 'text-accent-dark'
            )}>
              {stat.label}
            </p>
            <p className="text-3xl font-bold mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-card rounded-xl p-4 border border-theme">
        {/* Search */}
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-theme-muted" />
          <input
            type="text"
            placeholder="Search patients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={cn(
              'w-full pl-10 pr-4 py-2.5 rounded-lg text-sm',
              'bg-theme-secondary border border-theme',
              'focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary',
              'text-theme placeholder:text-theme-muted',
              'transition-all duration-200'
            )}
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-theme-muted" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as any)}
              className={cn(
                'pl-9 pr-8 py-2.5 rounded-lg text-sm appearance-none',
                'bg-theme-secondary border border-theme',
                'focus:outline-none focus:ring-2 focus:ring-primary',
                'text-theme',
                'cursor-pointer'
              )}
            >
              <option value="all">All Patients</option>
              <option value="pcos">PCOS Only</option>
              <option value="endometriosis">High Endo Risk</option>
            </select>
          </div>

          {/* View Toggle */}
          <div className="flex items-center bg-theme-secondary rounded-lg p-1 border border-theme">
            <button
              onClick={() => setViewMode('grid')}
              className={cn(
                'p-2 rounded-md transition-all duration-200',
                viewMode === 'grid' 
                  ? 'bg-primary text-white' 
                  : 'text-theme-muted hover:text-theme'
              )}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={cn(
                'p-2 rounded-md transition-all duration-200',
                viewMode === 'list' 
                  ? 'bg-primary text-white' 
                  : 'text-theme-muted hover:text-theme'
              )}
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          <button className={cn(
            'flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium',
            'bg-primary hover:bg-primary-dark text-white',
            'transition-colors duration-200'
          )}>
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>
      </div>

      {/* Results */}
      <div className="text-sm text-theme-secondary">
        Showing <span className="font-medium text-theme">{filteredPatients.length}</span> of{' '}
        <span className="font-medium text-theme">{patients.length}</span> patients
      </div>

      {/* Patient Grid */}
      <div className={cn(
        viewMode === 'grid' 
          ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4'
          : 'space-y-3'
      )}>
        {filteredPatients.map((patient, index) => (
          <PatientCard key={patient.id} patient={patient} index={index} />
        ))}
      </div>

      {/* Empty State */}
      {filteredPatients.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16 bg-card rounded-xl border border-theme border-dashed"
        >
          <Search className="w-12 h-12 text-theme-muted mx-auto mb-4" />
          <h3 className="text-lg font-medium text-theme mb-2">No patients found</h3>
          <p className="text-theme-secondary">Try adjusting your search</p>
        </motion.div>
      )}
    </div>
  );
}
