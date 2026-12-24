'use client';

import React, { useEffect, useState, useCallback, useId, useRef } from 'react';
import { AlertCircle, CheckCircle2, Info, Lock, X } from 'lucide-react';

export type AppDialogVariant = 'info' | 'success' | 'error' | 'session_expired';

export interface AppAlertOptions {
  title?: string;
  message: string;
  variant?: AppDialogVariant;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm?: () => void;
}

export interface AppConfirmOptions {
  title?: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
}

export interface AppPromptOptions {
  title: string;
  message?: string;
  defaultValue?: string;
  placeholder?: string;
  confirmLabel?: string;
  cancelLabel?: string;
}

type ActiveDialog =
  | { kind: 'alert'; options: AppAlertOptions; resolve: () => void }
  | { kind: 'confirm'; options: AppConfirmOptions; resolve: (value: boolean) => void }
  | { kind: 'prompt'; options: AppPromptOptions; resolve: (value: string | null) => void };

type DialogListener = (dialog: ActiveDialog) => void;

const listeners = new Set<DialogListener>();
const pendingQueue: ActiveDialog[] = [];

function enqueueDialog(dialog: ActiveDialog): void {
  if (listeners.size === 0) {
    pendingQueue.push(dialog);
    return;
  }
  const firstListener = listeners.values().next().value;
  if (firstListener) {
    firstListener(dialog);
  }
}

export function showAppAlert(
  messageOrOptions: string | AppAlertOptions,
): Promise<void> {
  const options: AppAlertOptions =
    typeof messageOrOptions === 'string'
      ? { message: messageOrOptions }
      : messageOrOptions;
  return new Promise((resolve) => {
    enqueueDialog({ kind: 'alert', options, resolve });
  });
}

export function showAppConfirm(options: AppConfirmOptions): Promise<boolean> {
  return new Promise((resolve) => {
    enqueueDialog({ kind: 'confirm', options, resolve });
  });
}

export function showAppPrompt(options: AppPromptOptions): Promise<string | null> {
  return new Promise((resolve) => {
    enqueueDialog({ kind: 'prompt', options, resolve });
  });
}

export function AppDialogProvider({ children }: { children: React.ReactNode }) {
  const [queue, setQueue] = useState<ActiveDialog[]>([]);
  const [promptValue, setPromptValue] = useState('');
  const dialogTitleId = useId();
  const dialogDescId = useId();
  const dialogPanelRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const active = queue[0] ?? null;

  useEffect(() => {
    const handler: DialogListener = (dialog) => {
      setQueue((prev) => [...prev, dialog]);
    };
    listeners.add(handler);
    if (pendingQueue.length > 0) {
      const drained = pendingQueue.splice(0, pendingQueue.length);
      setQueue((prev) => [...prev, ...drained]);
    }
    return () => {
      listeners.delete(handler);
    };
  }, []);

  useEffect(() => {
    if (active?.kind === 'prompt') {
      setPromptValue(active.options.defaultValue ?? '');
    }
  }, [active]);

  const dismissCurrent = useCallback(() => {
    if (!active) return;
    if (active.kind === 'alert') {
      active.resolve();
    } else if (active.kind === 'confirm') {
      active.resolve(false);
    } else {
      active.resolve(null);
    }
    setQueue((prev) => prev.slice(1));
  }, [active]);

  useEffect(() => {
    if (active) {
      if (!previousFocusRef.current && document.activeElement instanceof HTMLElement) {
        previousFocusRef.current = document.activeElement;
      }
      return;
    }
    if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        dismissCurrent();
        return;
      }
      if (e.key === 'Tab' && dialogPanelRef.current) {
        const focusables = Array.from(
          dialogPanelRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusables.length === 0) {
          e.preventDefault();
          dialogPanelRef.current.focus();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) {
          e.preventDefault();
          dialogPanelRef.current.focus();
          return;
        }
        const activeEl = document.activeElement;
        if (e.shiftKey) {
          if (activeEl === first || !dialogPanelRef.current.contains(activeEl)) {
            e.preventDefault();
            last.focus();
          }
        } else if (activeEl === last || !dialogPanelRef.current.contains(activeEl)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active, dismissCurrent]);

  const handleConfirmAlert = () => {
    if (!active || active.kind !== 'alert') return;
    const cb = active.options.onConfirm;
    active.resolve();
    setQueue((prev) => prev.slice(1));
    if (cb) {
      cb();
    } else if (active.options.variant === 'session_expired' && typeof window !== 'undefined') {
      const redirect = `${window.location.pathname}${window.location.search}`;
      window.location.href = `/login?redirect_url=${encodeURIComponent(redirect || '/explore')}`;
    }
  };

  const handleConfirmChoice = (confirmed: boolean) => {
    if (!active || active.kind !== 'confirm') return;
    active.resolve(confirmed);
    setQueue((prev) => prev.slice(1));
  };

  const handlePromptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!active || active.kind !== 'prompt') return;
    active.resolve(promptValue);
    setQueue((prev) => prev.slice(1));
  };

  const renderIcon = (variant: AppDialogVariant = 'info') => {
    if (variant === 'session_expired') {
      return (
        <div className="w-10 h-10 rounded-full bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center shrink-0">
          <Lock className="w-5 h-5" />
        </div>
      );
    }
    if (variant === 'error') {
      return (
        <div className="w-10 h-10 rounded-full bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center shrink-0">
          <AlertCircle className="w-5 h-5" />
        </div>
      );
    }
    if (variant === 'success') {
      return (
        <div className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
          <CheckCircle2 className="w-5 h-5" />
        </div>
      );
    }
    return (
      <div className="w-10 h-10 rounded-full bg-neutral-100 border border-neutral-200 text-neutral-700 flex items-center justify-center shrink-0">
        <Info className="w-5 h-5" />
      </div>
    );
  };

  return (
    <>
      {children}
      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={dialogTitleId}
          aria-describedby={active.options.message ? dialogDescId : undefined}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-2xs animate-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) dismissCurrent();
          }}
        >
          <div
            ref={dialogPanelRef}
            tabIndex={-1}
            className="w-full max-w-md rounded-2xl bg-white border border-neutral-200 shadow-2xl p-6 text-left relative animate-scale-up focus:outline-none"
          >
            <button
              type="button"
              onClick={dismissCurrent}
              aria-label="Close popup"
              className="absolute top-4 right-4 min-h-[44px] min-w-[44px] rounded-full hover:bg-neutral-100 flex items-center justify-center text-neutral-500 hover:text-neutral-900 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {active.kind === 'alert' && (
              <div>
                <div className="flex items-start gap-3.5 pr-8">
                  {renderIcon(active.options.variant)}
                  <div className="min-w-0 pt-0.5">
                    <h3 id={dialogTitleId} className="text-base font-semibold text-neutral-900 leading-snug">
                      {active.options.title ||
                        (active.options.variant === 'session_expired'
                          ? 'Session expired'
                          : active.options.variant === 'error'
                            ? 'Action could not be completed'
                            : active.options.variant === 'success'
                              ? 'Done'
                              : 'Information')}
                    </h3>
                    <p id={dialogDescId} className="mt-1.5 text-sm text-neutral-600 leading-relaxed break-words">
                      {active.options.message}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-end gap-2.5">
                  {active.options.variant === 'session_expired' && (
                    <button
                      type="button"
                      onClick={dismissCurrent}
                      className="min-h-[44px] px-4 py-2 rounded-xl border border-neutral-300 bg-white hover:bg-neutral-50 text-sm font-medium text-neutral-800 transition-colors cursor-pointer"
                    >
                      {active.options.cancelLabel || 'Dismiss'}
                    </button>
                  )}
                  <button
                    type="button"
                    autoFocus
                    onClick={handleConfirmAlert}
                    className="min-h-[44px] px-5 py-2 rounded-xl bg-neutral-900 hover:bg-black text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {active.options.confirmLabel ||
                      (active.options.variant === 'session_expired' ? 'Log in again' : 'OK')}
                  </button>
                </div>
              </div>
            )}

            {active.kind === 'confirm' && (
              <div>
                <div className="flex items-start gap-3.5 pr-8">
                  {renderIcon(active.options.destructive ? 'error' : 'info')}
                  <div className="min-w-0 pt-0.5">
                    <h3 id={dialogTitleId} className="text-base font-semibold text-neutral-900 leading-snug">
                      {active.options.title || 'Confirm action'}
                    </h3>
                    <p id={dialogDescId} className="mt-1.5 text-sm text-neutral-600 leading-relaxed break-words">
                      {active.options.message}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleConfirmChoice(false)}
                    className="min-h-[44px] px-4 py-2 rounded-xl border border-neutral-300 bg-white hover:bg-neutral-50 text-sm font-medium text-neutral-800 transition-colors cursor-pointer"
                  >
                    {active.options.cancelLabel || 'Cancel'}
                  </button>
                  <button
                    type="button"
                    autoFocus
                    onClick={() => handleConfirmChoice(true)}
                    className={`min-h-[44px] px-5 py-2 rounded-xl text-white text-sm font-semibold transition-colors cursor-pointer ${
                      active.options.destructive
                        ? 'bg-rose-600 hover:bg-rose-700'
                        : 'bg-neutral-900 hover:bg-black'
                    }`}
                  >
                    {active.options.confirmLabel || 'Confirm'}
                  </button>
                </div>
              </div>
            )}

            {active.kind === 'prompt' && (
              <form onSubmit={handlePromptSubmit}>
                <div className="pr-8">
                  <h3 id={dialogTitleId} className="text-base font-semibold text-neutral-900 leading-snug">
                    {active.options.title}
                  </h3>
                  {active.options.message && (
                    <p id={dialogDescId} className="mt-1 text-sm text-neutral-600 leading-relaxed">
                      {active.options.message}
                    </p>
                  )}
                </div>

                <textarea
                  rows={3}
                  autoFocus
                  value={promptValue}
                  onChange={(e) => setPromptValue(e.target.value)}
                  placeholder={active.options.placeholder || 'Enter details...'}
                  className="mt-4 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 focus:outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900"
                />

                <div className="mt-5 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={dismissCurrent}
                    className="min-h-[44px] px-4 py-2 rounded-xl border border-neutral-300 bg-white hover:bg-neutral-50 text-sm font-medium text-neutral-800 transition-colors cursor-pointer"
                  >
                    {active.options.cancelLabel || 'Cancel'}
                  </button>
                  <button
                    type="submit"
                    className="min-h-[44px] px-5 py-2 rounded-xl bg-neutral-900 hover:bg-black text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {active.options.confirmLabel || 'Submit'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
