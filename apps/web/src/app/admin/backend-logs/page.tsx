'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  RefreshCw,
  Search,
  Terminal,
  XCircle,
} from 'lucide-react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';

interface BackendLogEntry {
  id: string;
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR';
  method: string;
  path: string;
  statusCode: number;
  durationMs: number;
  ip: string;
  userId?: string;
  message: string;
  errorStack?: string;
}

interface LogSummary {
  total: number;
  info: number;
  warn: number;
  error: number;
}

export default function BackendLogsPage() {
  const [logs, setLogs] = useState<BackendLogEntry[]>([]);
  const [summary, setSummary] = useState<LogSummary>({
    total: 0,
    info: 0,
    warn: 0,
    error: 0,
  });
  const [levelFilter, setLevelFilter] = useState<string>('ALL');
  const [methodFilter, setMethodFilter] = useState<string>('ALL');
  const [search, setSearch] = useState<string>('');
  const [liveTail, setLiveTail] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const apiUrl =
    process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

  const getToken = () =>
    typeof window !== 'undefined'
      ? localStorage.getItem('adminAccessToken') ||
        localStorage.getItem('accessToken')
      : null;

  const fetchLogs = useCallback(async (manual = false) => {
    const token = getToken();
    if (!token) return;
    if (manual) setIsRefreshing(true);
    try {
      const params = new URLSearchParams({
        level: levelFilter,
        method: methodFilter,
        limit: '150',
      });
      if (search.trim()) params.set('search', search.trim());

      const res = await fetch(
        `${apiUrl}/admin/observability/logs?${params.toString()}`,
        { headers: { Authorization: `Bearer ${token}` } },
      );
      if (res.ok) {
        const json = await res.json().catch(() => null);
        if (json?.data) {
          setLogs(json.data.logs || []);
          setSummary(
            json.data.summary || { total: 0, info: 0, warn: 0, error: 0 },
          );
        }
      }
    } catch {
      // Ignore transient polling errors
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, [apiUrl, levelFilter, methodFilter, search]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  useEffect(() => {
    if (!liveTail) return;
    const timer = setInterval(() => fetchLogs(false), 4000);
    return () => clearInterval(timer);
  }, [liveTail, fetchLogs]);

  const levelBadge = (level: BackendLogEntry['level']) => {
    if (level === 'ERROR') {
      return 'bg-rose-100 text-rose-700 border-rose-200';
    }
    if (level === 'WARN') {
      return 'bg-amber-100 text-amber-800 border-amber-200';
    }
    return 'bg-emerald-100 text-emerald-700 border-emerald-200';
  };

  return (
    <>
      <AdminSidebar />
      <div className="p-6 w-full max-w-7xl mx-auto space-y-6 overflow-x-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 flex items-center gap-2.5">
            <Terminal className="w-6 h-6 text-rose-600" />
            Backend Logs
          </h1>
          <p className="text-sm text-neutral-500 mt-1">
            Live HTTP requests, mutations, 4xx/5xx errors, and stack traces for
            production debugging.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setLiveTail((prev) => !prev)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border flex items-center gap-2 cursor-pointer ${
              liveTail
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                : 'bg-white border-neutral-200 text-neutral-600'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                liveTail ? 'bg-emerald-500 animate-pulse' : 'bg-neutral-400'
              }`}
            />
            {liveTail ? 'Live Tail ON' : 'Live Tail PAUSED'}
          </button>

          <button
            type="button"
            onClick={() => fetchLogs(true)}
            disabled={isRefreshing}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-700 flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            {isRefreshing ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <div className="text-xs font-semibold text-neutral-500">Buffered</div>
          <div className="text-2xl font-bold text-neutral-900 mt-1">
            {summary.total}
          </div>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <div className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
            <Activity className="w-3.5 h-3.5" /> 2xx / 3xx Info
          </div>
          <div className="text-2xl font-bold text-neutral-900 mt-1">
            {summary.info}
          </div>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <div className="text-xs font-semibold text-amber-600 flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5" /> 4xx Warnings
          </div>
          <div className="text-2xl font-bold text-neutral-900 mt-1">
            {summary.warn}
          </div>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <div className="text-xs font-semibold text-rose-600 flex items-center gap-1">
            <XCircle className="w-3.5 h-3.5" /> 5xx Errors
          </div>
          <div className="text-2xl font-bold text-neutral-900 mt-1">
            {summary.error}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between bg-white border border-neutral-200 rounded-2xl p-3">
        <div className="flex flex-wrap items-center gap-2">
          {(['ALL', 'INFO', 'WARN', 'ERROR'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevelFilter(lvl)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                levelFilter === lvl
                  ? 'bg-neutral-900 text-white'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
              }`}
            >
              {lvl}
            </button>
          ))}
          <select
            value={methodFilter}
            onChange={(e) => setMethodFilter(e.target.value)}
            aria-label="Filter by HTTP method"
            className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-neutral-200 bg-neutral-50 text-neutral-700"
          >
            <option value="ALL">All Methods</option>
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PATCH">PATCH</option>
            <option value="PUT">PUT</option>
            <option value="DELETE">DELETE</option>
          </select>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter path, IP, message..."
            className="w-full h-9 pl-9 pr-3 rounded-xl border border-neutral-200 bg-neutral-50 text-xs focus:outline-none focus:bg-white"
          />
        </div>
      </div>

      {/* Log Stream */}
      <div className="rounded-2xl border border-neutral-200 bg-white overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-sm text-neutral-500">
            Loading backend logs...
          </div>
        ) : logs.length === 0 ? (
          <div className="p-8 text-center text-sm text-neutral-500">
            No matching backend logs recorded yet.
          </div>
        ) : (
          <div className="divide-y divide-neutral-100">
            {logs.map((log) => (
              <div key={log.id} className="p-3.5 hover:bg-neutral-50/70">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${levelBadge(
                        log.level,
                      )}`}
                    >
                      {log.level}
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-neutral-100 text-neutral-800">
                      {log.method}
                    </span>
                    <span className="text-xs font-mono text-neutral-900 truncate">
                      {log.path}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-[11px] text-neutral-500 font-mono">
                    <span>HTTP {log.statusCode}</span>
                    <span>{log.durationMs}ms</span>
                    <span>{log.ip}</span>
                    <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                  </div>
                </div>

                <div className="mt-1.5 text-xs text-neutral-600 flex items-center justify-between gap-2">
                  <span className="truncate">{log.message}</span>
                  {log.errorStack && (
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(expandedId === log.id ? null : log.id)
                      }
                      className="text-[11px] font-semibold text-rose-600 hover:underline shrink-0 cursor-pointer"
                    >
                      {expandedId === log.id ? 'Hide stack' : 'View stack'}
                    </button>
                  )}
                </div>

                {expandedId === log.id && log.errorStack && (
                  <pre className="mt-2 p-3 rounded-xl bg-neutral-900 text-neutral-100 text-[11px] font-mono overflow-x-auto">
                    {log.errorStack}
                  </pre>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
      </div>
    </>
  );
}
