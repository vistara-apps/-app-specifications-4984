import { useState } from 'react';
import { Cpu, Database, Zap, CheckCircle } from 'lucide-react';

interface Project {
  id: string;
  name: string;
  description: string;
  category: string;
  reward: string;
  contributors: number;
  progress: number;
}

export default function DeSci() {
  const [projects] = useState<Project[]>([
    {
      id: '1',
      name: 'Protein Folding Research',
      description: 'Contribute compute power to advance protein structure prediction',
      category: 'Compute',
      reward: '$0.05/hr',
      contributors: 1234,
      progress: 67,
    },
    {
      id: '2',
      name: 'Climate Data Analysis',
      description: 'Share environmental data to improve climate models',
      category: 'Data',
      reward: '$0.10/GB',
      contributors: 856,
      progress: 45,
    },
    {
      id: '3',
      name: 'Drug Discovery AI',
      description: 'Train AI models for pharmaceutical research',
      category: 'Compute',
      reward: '$0.08/hr',
      contributors: 2341,
      progress: 82,
    },
    {
      id: '4',
      name: 'Genomic Sequencing',
      description: 'Contribute to open genomic database',
      category: 'Data',
      reward: '$0.15/GB',
      contributors: 567,
      progress: 34,
    },
  ]);

  const [activeContributions, setActiveContributions] = useState<string[]>([]);

  const toggleContribution = (projectId: string) => {
    if (activeContributions.includes(projectId)) {
      setActiveContributions(activeContributions.filter(id => id !== projectId));
    } else {
      setActiveContributions([...activeContributions, projectId]);
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">DeSci Contributions</h2>
        <p className="text-sm sm:text-base text-text-secondary">
          Earn rewards by contributing to decentralized scientific research
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <div className="glow-card">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <Cpu className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-xs sm:text-sm text-text-secondary">Total Compute</p>
              <p className="text-lg sm:text-xl font-bold">24.5 hrs</p>
            </div>
          </div>
        </div>
        
        <div className="glow-card">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <Database className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-xs sm:text-sm text-text-secondary">Data Shared</p>
              <p className="text-lg sm:text-xl font-bold">12.3 GB</p>
            </div>
          </div>
        </div>
        
        <div className="glow-card">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-xs sm:text-sm text-text-secondary">Rewards Earned</p>
              <p className="text-lg sm:text-xl font-bold text-accent">$234.56</p>
            </div>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {projects.map((project) => {
          const isActive = activeContributions.includes(project.id);
          
          return (
            <div key={project.id} className="glow-card">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-bold mb-1">{project.name}</h3>
                  <p className="text-xs sm:text-sm text-text-secondary mb-3">{project.description}</p>
                </div>
                {isActive && (
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 ml-2" />
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  project.category === 'Compute'
                    ? 'bg-purple-500/20 text-purple-400'
                    : 'bg-blue-500/20 text-blue-400'
                }`}>
                  {project.category}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-accent/20 text-accent">
                  {project.reward}
                </span>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between text-xs sm:text-sm mb-2">
                  <span className="text-text-secondary">Progress</span>
                  <span className="font-medium">{project.progress}%</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-500"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between mb-4">
                <span className="text-xs sm:text-sm text-text-secondary">
                  {project.contributors.toLocaleString()} contributors
                </span>
              </div>

              <button
                onClick={() => toggleContribution(project.id)}
                className={`w-full py-3 rounded-md font-medium transition-all duration-250 ${
                  isActive
                    ? 'bg-warning/20 text-warning hover:bg-warning/30'
                    : 'bg-primary/20 text-accent hover:bg-primary/30'
                }`}
              >
                {isActive ? 'Stop Contributing' : 'Start Contributing'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}