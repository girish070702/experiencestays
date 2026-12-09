'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  Cpu,
  Database,
  HardDrive,
  RefreshCw,
  Server,
} from 'lucide-react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';

interface SystemHealthData {
  status: 'HEALTHY' | 'DEGRADED';
  timestamp: string;
  uptimeSeconds: number;
  environment: string;
  nodeVersion: string;
  platform: string;
  cpuCores: number;
  memory: {
    rssMb: number;
    heapUsedMb: number;
    heapTotalMb: number;
    systemTotalMb: number;
    systemUsedMb: number;
    systemUsagePercent: number;
  };
  database: {
    status: 'UP' | 'DOWN';
    latencyMs: number;
    counts: {
      users: number;
      hostApplications: number;
      helpQueries: number;
      blockedIps: number;
      adminNotifications: number;
    };
  };
  traffic: {
    bufferedRequests: number;
    errorCount: number;
    warnCount: number;
    avgResponseMs: number;
  };
}

function formatUptime(seconds: number): string {
  const d = Math.floor(seconds / 86400);
  const h = Math.floor((seconds % 86400) / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return [d > 0 ? `${d}d` : '', h > 0 ? `${h}h` : '', `${m}m`, `${s}s`]
    .filter(Boolean)
    .join(' ');
}

export default function SystemHealthPage() {
  const [health, setHealth] = useState<SystemHealthData | null>(null);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const apiUrl =
    process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

  const fetchHealth = useCallback(async (manual = false) => {
    const token =
      typeof window !== 'undefined'
        ? localStorage.getItem('adminAccessToken') ||
          localStorage.getItem('accessToken')
        : null;
    if (!token) return;
    if (manual) setIsRefreshing(true);
    try {
      const res = await fetch(`${apiUrl}/admin/observability/health`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const json = await res.json().catch(() => null);
        if (json?.data) setHealth(json.data);
      }
    } catch {
      // Ignore transient errors
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, [apiUrl]);

  useEffect(() => {
    fetchHealth(false);
    const timer = setInterval(() => fetchHealth(false), 10000);
    return () => clearInterval(timer);
  }, [fetchHealth]);

  return (
    <>
      <AdminSidebar />
      <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 flex items-center gap-2.5">
            <Activity className="w-6 h-6 text-rose-600" />
            System Health
          </h1>
          <p className="text-sm text-neutral-500 mt-1">
            Real-time API runtime, PostgreSQL latency, memory footprint, and
            traffic diagnostics.
          </p>
        </div>

        <button
          type="button"
          onClick={() => fetchHealth(true)}
          disabled={isRefreshing}
          className="px-4 py-2 rounded-xl text-xs font-semibold border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-700 flex items-center gap-2 self-start sm:self-auto cursor-pointer disabled:opacity-60"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
          {isRefreshing ? 'Refreshing...' : 'Refresh Now'}
        </button>
      </div>

      {loading || !health ? (
        <div className="rounded-2xl border border-neutral-200 bg-white p-10 text-center text-sm text-neutral-500">
          Checking system health...
        </div>
      ) : (
        <>
          {/* Status Banner */}
          <div
            className={`rounded-2xl border p-5 flex flex-wrap items-center justify-between gap-4 ${
              health.status === 'HEALTHY'
                ? 'bg-emerald-50/70 border-emerald-200'
                : 'bg-rose-50/70 border-rose-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <span
                className={`w-3.5 h-3.5 rounded-full ${
                  health.status === 'HEALTHY'
                    ? 'bg-emerald-500 animate-pulse'
                    : 'bg-rose-500'
                }`}
              />
              <div>
                <div className="text-sm font-bold text-neutral-900">
                  Overall System Status: {health.status}
                </div>
                <div className="text-xs text-neutral-600">
                  Environment: {health.environment} • Node {health.nodeVersion} •{' '}
                  {health.platform}
                </div>
              </div>
            </div>
            <div className="text-xs font-mono text-neutral-700">
              Uptime: {formatUptime(health.uptimeSeconds)}
            </div>
          </div>

          {/* Core Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Database */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-neutral-900 flex items-center gap-2">
                  <Database className="w-4 h-4 text-rose-600" />
                  PostgreSQL Database
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                    health.database.status === 'UP'
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-rose-100 text-rose-700'
                  }`}
                >
                  {health.database.status}
                </span>
              </div>
              <div className="text-2xl font-bold text-neutral-900">
                {health.database.latencyMs} ms
              </div>
              <div className="text-xs text-neutral-500">
                Query ping latency
              </div>
            </div>

            {/* Memory */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-neutral-900 flex items-center gap-2">
                  <HardDrive className="w-4 h-4 text-rose-600" />
                  Memory Usage
                </span>
                <span className="text-xs font-mono text-neutral-500">
                  {health.memory.systemUsagePercent}% RAM
                </span>
              </div>
              <div className="text-2xl font-bold text-neutral-900">
                {health.memory.heapUsedMb} MB{' '}
                <span className="text-sm font-normal text-neutral-500">
                  / {health.memory.heapTotalMb} MB heap
                </span>
              </div>
              <div className="text-xs text-neutral-500">
                RSS: {health.memory.rssMb} MB • System:{' '}
                {health.memory.systemUsedMb} / {health.memory.systemTotalMb} MB
              </div>
            </div>

            {/* Traffic & CPU */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-neutral-900 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-rose-600" />
                  API Traffic & CPU
                </span>
                <span className="text-xs font-mono text-neutral-500">
                  {health.cpuCores} Cores
                </span>
              </div>
              <div className="text-2xl font-bold text-neutral-900">
                {health.traffic.avgResponseMs} ms{' '}
                <span className="text-sm font-normal text-neutral-500">
                  avg response
                </span>
              </div>
              <div className="text-xs text-neutral-500">
                {health.traffic.bufferedRequests} reqs •{' '}
                <span className="text-amber-600 font-semibold">
                  {health.traffic.warnCount} 4xx
                </span>{' '}
                •{' '}
                <span className="text-rose-600 font-semibold">
                  {health.traffic.errorCount} 5xx
                </span>
              </div>
            </div>
          </div>

          {/* Database Table Counts */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-5">
            <h2 className="text-sm font-bold text-neutral-900 flex items-center gap-2 mb-4">
              <Server className="w-4 h-4 text-rose-600" />
              Core Database Record Counts
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              {[
                { label: 'Users', value: health.database.counts.users },
                {
                  label: 'Host Listings',
                  value: health.database.counts.hostApplications,
                },
                {
                  label: 'Help Queries',
                  value: health.database.counts.helpQueries,
                },
                {
                  label: 'Blocked IPs',
                  value: health.database.counts.blockedIps,
                },
                {
                  label: 'Admin Alerts',
                  value: health.database.counts.adminNotifications,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl bg-neutral-50 border border-neutral-100 p-3.5"
                >
                  <div className="text-xs text-neutral-500">{item.label}</div>
                  <div className="text-xl font-bold text-neutral-900 mt-1">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
      </div>
    </>
  );
}
