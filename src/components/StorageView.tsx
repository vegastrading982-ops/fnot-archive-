import React, { useState } from 'react';
import { 
  HardDrive, 
  Database, 
  ShieldCheck, 
  Activity, 
  Zap, 
  RefreshCw, 
  CheckCircle2, 
  Layers 
} from 'lucide-react';
import { StorageNode } from '../types';

interface StorageViewProps {
  storageNodes: StorageNode[];
}

export const StorageView: React.FC<StorageViewProps> = ({ storageNodes }) => {
  const [scrubbing, setScrubbing] = useState<boolean>(false);
  const [scrubComplete, setScrubComplete] = useState<boolean>(false);

  const handleRunScrub = () => {
    setScrubbing(true);
    setTimeout(() => {
      setScrubbing(false);
      setScrubComplete(true);
      setTimeout(() => setScrubComplete(false), 4000);
    }, 2000);
  };

  const totalUsed = storageNodes.reduce((acc, curr) => acc + curr.usedGB, 0);
  const totalCapacity = storageNodes.reduce((acc, curr) => acc + curr.totalGB, 0);
  const percentOverall = ((totalUsed / totalCapacity) * 100).toFixed(1);

  return (
    <div className="p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#1B2027]">
        <div>
          <span className="text-[10px] font-mono tracking-widest uppercase text-[#C5A46A] block">
            CAMERA & EDITING · INFRASTRUCTURE & SAN REPOSITORY
          </span>
          <h1 className="text-2xl font-display font-bold text-[#F3F0E9] mt-0.5">
            Storage & Tape Archival Management
          </h1>
          <p className="text-xs text-[#9299A4] mt-0.5">
            Dedicated SAN, NVMe scratch disks, LTO-9 tape robots, and cloud storage pools for camera dumps and mastering.
          </p>
        </div>

        <button
          onClick={handleRunScrub}
          disabled={scrubbing}
          className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#090A0C] bg-[#C5A46A] hover:bg-[#D4B67D] rounded-lg transition-all shadow disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${scrubbing ? 'animate-spin' : ''}`} />
          <span>{scrubbing ? 'Scrubbing Parity Arrays...' : 'Run Parity & Checksum Scrub'}</span>
        </button>
      </div>

      {scrubComplete && (
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2 font-mono">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Parity verification complete on all 4 volumes: 100% checksum integrity verified. Zero corrupted blocks.</span>
        </div>
      )}

      {/* Aggregate Overview Card */}
      <div className="p-6 rounded-2xl bg-[#12151A] border border-[#1B2027] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#9299A4]">
              Total Departmental Storage Pool
            </h3>
            <div className="text-3xl font-display font-bold text-[#F3F0E9] mt-1">
              {(totalUsed / 1000).toFixed(1)} TB <span className="text-sm font-sans font-normal text-[#9299A4]">/ {(totalCapacity / 1000).toFixed(1)} TB Allocated</span>
            </div>
          </div>
          <span className="text-xs font-mono text-[#C5A46A] bg-[#090A0C] px-3 py-1.5 rounded-lg border border-[#1B2027]">
            {percentOverall}% Total Utilization
          </span>
        </div>

        <div className="w-full bg-[#090A0C] h-3 rounded-full overflow-hidden p-0.5 border border-[#1B2027]">
          <div
            className="bg-gradient-to-r from-[#C5A46A] via-[#D4B67D] to-[#8C6D39] h-full rounded-full transition-all duration-700"
            style={{ width: `${percentOverall}%` }}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 text-xs font-mono text-[#9299A4]">
          <div>
            <span className="block text-[10px] uppercase">NVMe Scratch:</span>
            <span className="text-[#F3F0E9] font-medium">18.4 TB Used</span>
          </div>
          <div>
            <span className="block text-[10px] uppercase">100GbE Studio SAN:</span>
            <span className="text-[#F3F0E9] font-medium">84.2 TB Used</span>
          </div>
          <div>
            <span className="block text-[10px] uppercase">LTO-9 Cold Vault:</span>
            <span className="text-[#F3F0E9] font-medium">342.0 TB Preserved</span>
          </div>
          <div>
            <span className="block text-[10px] uppercase">Cloud Sovereign Vault:</span>
            <span className="text-[#F3F0E9] font-medium">210.0 TB Mirrored</span>
          </div>
        </div>
      </div>

      {/* Storage Node Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {storageNodes.map((node) => {
          const usedPercent = ((node.usedGB / node.totalGB) * 100).toFixed(1);
          return (
            <div
              key={node.name}
              className="p-6 rounded-2xl bg-[#12151A] border border-[#1B2027] hover:border-[#C5A46A]/40 transition-all space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#090A0C] border border-[#1B2027] flex items-center justify-center text-[#C5A46A] shrink-0">
                    <HardDrive className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#F3F0E9] font-mono">
                      {node.name}
                    </h3>
                    <p className="text-[11px] text-[#9299A4]">
                      {node.type}
                    </p>
                  </div>
                </div>

                <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded">
                  {node.health}
                </span>
              </div>

              {/* Node Usage Progress */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-[#9299A4]">Used: {(node.usedGB / 1000).toFixed(1)} TB</span>
                  <span className="text-[#F3F0E9]">{usedPercent}%</span>
                </div>
                <div className="w-full bg-[#090A0C] h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-[#C5A46A] h-full rounded-full"
                    style={{ width: `${usedPercent}%` }}
                  />
                </div>
              </div>

              {/* Node specs */}
              <div className="p-3 rounded-xl bg-[#090A0C] border border-[#1B2027] space-y-1 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="text-[#9299A4]">Mount:</span>
                  <span className="text-[#F3F0E9] truncate max-w-[200px]">{node.mountPoint}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9299A4]">Throughput:</span>
                  <span className="text-[#C5A46A]">{node.speed}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
