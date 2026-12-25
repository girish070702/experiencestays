'use client';

import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { showAppAlert } from '@/components/common/AppDialogProvider';
import {
  AvailabilityPanelId,
  AvailabilitySettings,
  getAdvanceNoticeLabel,
} from './availability-editor.types';
import {
  AdvanceNoticePanel,
  MaximumNightsPanel,
  MinimumNightsPanel,
  SameDayCutoffPanel,
} from './AvailabilityPanels';

interface AvailabilityEditorProps {
  settings: AvailabilitySettings;
  selectedPanel: AvailabilityPanelId | null;
  onSelectPanel: (panel: AvailabilityPanelId | null) => void;
  onSaveAvailability: (patch: Partial<AvailabilitySettings>) => Promise<boolean>;
}

export const AvailabilityEditor: React.FC<AvailabilityEditorProps> = ({
  settings,
  selectedPanel,
  onSelectPanel,
  onSaveAvailability,
}) => {
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (patch: Partial<AvailabilitySettings>) => {
    if (isSaving) return;
    setIsSaving(true);
    try {
      const ok = await onSaveAvailability(patch);
      if (ok) {
        onSelectPanel(null);
      }
    } finally {
      setIsSaving(false);
    }
  };

  const cards: Array<{ id: AvailabilityPanelId; title: string; value: string }> = [
    { id: 'min-nights', title: 'Minimum nights', value: String(settings.minNights) },
    { id: 'max-nights', title: 'Maximum nights', value: String(settings.maxNights) },
    {
      id: 'advance-notice',
      title: 'Advance notice',
      value: getAdvanceNoticeLabel(settings.advanceNotice),
    },
    {
      id: 'same-day-cutoff',
      title: 'Same-day advance notice',
      value: settings.sameDayCutoffTime,
    },
  ];

  return (
    <div className="max-w-5xl">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className={`${selectedPanel ? 'xl:col-span-6' : 'xl:col-span-8'} space-y-4`}>
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-900 tracking-tight">
              Availability
            </h2>
            <p className="text-sm text-neutral-500 mt-1.5">
              These settings apply to all nights, unless you customise them by date.
            </p>
          </div>

          <div className="pt-2 space-y-3">
            {cards.map((card) => {
              const isSelected = selectedPanel === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => onSelectPanel(isSelected ? null : card.id)}
                  className={`w-full text-left rounded-2xl bg-white p-5 transition-all cursor-pointer ${
                    isSelected
                      ? 'border-2 border-neutral-900'
                      : 'border border-neutral-200 hover:border-neutral-400'
                  }`}
                >
                  <p className="text-xs font-medium text-neutral-600">{card.title}</p>
                  <p className="text-lg font-semibold text-neutral-900 mt-1">{card.value}</p>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() =>
              void showAppAlert({
                variant: 'info',
                title: 'Calendar availability',
                message:
                  'Per-date availability overrides will appear in the Host Calendar view. These default availability rules currently apply to all open nights.',
              })
            }
            className="w-full min-h-[44px] rounded-xl bg-neutral-100 hover:bg-neutral-200/80 px-4 py-3 flex items-center gap-2.5 text-sm font-medium text-neutral-900 cursor-pointer transition-colors"
          >
            <ExternalLink className="w-4 h-4 text-neutral-700 shrink-0" />
            <span>Find more availability settings like these in the calendar</span>
          </button>
        </div>

        {selectedPanel && (
          <div className="xl:col-span-6">
            {selectedPanel === 'min-nights' && (
              <MinimumNightsPanel
                settings={settings}
                isSaving={isSaving}
                onCancel={() => onSelectPanel(null)}
                onSave={handleSave}
              />
            )}
            {selectedPanel === 'max-nights' && (
              <MaximumNightsPanel
                settings={settings}
                isSaving={isSaving}
                onCancel={() => onSelectPanel(null)}
                onSave={handleSave}
              />
            )}
            {selectedPanel === 'advance-notice' && (
              <AdvanceNoticePanel
                settings={settings}
                isSaving={isSaving}
                onCancel={() => onSelectPanel(null)}
                onSave={handleSave}
              />
            )}
            {selectedPanel === 'same-day-cutoff' && (
              <SameDayCutoffPanel
                settings={settings}
                isSaving={isSaving}
                onCancel={() => onSelectPanel(null)}
                onSave={handleSave}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};
