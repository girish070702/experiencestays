'use client';

import React, { useState } from 'react';
import {
  ArrowLeft,
  Camera,
  Cigarette,
  CigaretteOff,
  Clock,
  DoorClosed,
  Home,
  KeyRound,
  PartyPopper,
  PawPrint,
  Users,
} from 'lucide-react';
import { showAppAlert } from '@/components/common/AppDialogProvider';
import { MaximumGuestsEditor } from './MaximumGuestsEditor';
import {
  HouseRulePanelId,
  HouseRulesState,
  SmokingPolicyValue,
} from './house-rules.types';
import {
  AdditionalRuleTextPanel,
  LockUpPanel,
  QuietHoursPanel,
  RadioChoicePanel,
} from './HouseRulesPanels';

interface HouseRulesEditorProps {
  rules: HouseRulesState;
  guestCapacity: number;
  selectedPanel: HouseRulePanelId | null;
  onSelectPanel: (panel: HouseRulePanelId | null) => void;
  onSaveHouseRules: (patch: Partial<HouseRulesState>) => Promise<boolean>;
  onSaveGuestCapacity: (nextCapacity: number) => Promise<boolean>;
}

export const HouseRulesEditor: React.FC<HouseRulesEditorProps> = ({
  rules,
  guestCapacity,
  selectedPanel,
  onSelectPanel,
  onSaveHouseRules,
  onSaveGuestCapacity,
}) => {
  const [isSaving, setIsSaving] = useState(false);

  const saveRule = async (patch: Partial<HouseRulesState>) => {
    if (isSaving) return;
    setIsSaving(true);
    try {
      const ok = await onSaveHouseRules(patch);
      if (ok) onSelectPanel(null);
    } finally {
      setIsSaving(false);
    }
  };

  const standardRows: Array<{
    id: HouseRulePanelId;
    title: string;
    subtitle?: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'guests',
      title: `Up to ${Math.max(1, guestCapacity)} overnight guests`,
      icon: <Users className="w-5 h-5 text-neutral-700 shrink-0" />,
    },
    {
      id: 'pets',
      title:
        rules.petsAllowed === true
          ? 'Pets allowed'
          : rules.petsAllowed === false
            ? 'No pets'
            : 'Pets (Add details)',
      icon: <PawPrint className="w-5 h-5 text-neutral-700 shrink-0" />,
    },
    {
      id: 'smoking',
      title:
        rules.smokingPolicy === 'ALLOWED'
          ? 'Smoking allowed'
          : rules.smokingPolicy === 'OUTDOORS_ONLY'
            ? 'Smoking allowed outdoors only'
            : rules.smokingPolicy === 'NOT_ALLOWED'
              ? 'No smoking'
              : 'Smoking (Add details)',
      subtitle: 'Includes vaping and e-cigarettes',
      icon:
        rules.smokingPolicy === 'NOT_ALLOWED' ? (
          <CigaretteOff className="w-5 h-5 text-neutral-700 shrink-0" />
        ) : (
          <Cigarette className="w-5 h-5 text-neutral-700 shrink-0" />
        ),
    },
    {
      id: 'quiet-hours',
      title: 'Quiet hours',
      subtitle:
        rules.quietHoursStart && rules.quietHoursEnd
          ? `${rules.quietHoursStart}–${rules.quietHoursEnd}`
          : 'Add quiet hours',
      icon: <Clock className="w-5 h-5 text-neutral-700 shrink-0" />,
    },
    {
      id: 'events',
      title:
        rules.eventsAllowed === true
          ? 'Events allowed'
          : rules.eventsAllowed === false
            ? 'No events'
            : 'Events (Add details)',
      icon: <PartyPopper className="w-5 h-5 text-neutral-700 shrink-0" />,
    },
    {
      id: 'commercial-photography',
      title:
        rules.commercialPhotographyAllowed === true
          ? 'Commercial photography allowed'
          : rules.commercialPhotographyAllowed === false
            ? 'No commercial photography'
            : 'Commercial photography (Add details)',
      subtitle: 'Includes commercial filming',
      icon: <Camera className="w-5 h-5 text-neutral-700 shrink-0" />,
    },
    {
      id: 'lock-up',
      title:
        rules.lockUpRequired === true
          ? 'Lock up at checkout'
          : rules.lockUpRequired === false
            ? 'Lock up not required'
            : 'Lock up at checkout (Add details)',
      subtitle: rules.lockUpInstructions.trim() || undefined,
      icon: <KeyRound className="w-5 h-5 text-neutral-700 shrink-0" />,
    },
  ];

  const renderLeftList = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-base font-semibold text-neutral-900">Standard house rules</h3>
        <p className="text-xs text-neutral-500 mt-1">
          Guests are expected to follow your rules, and Experience Stays is here to help if they
          don&apos;t.
        </p>
        <div className="mt-4 space-y-2.5">
          {standardRows.map((row) => {
            const active = selectedPanel === row.id;
            return (
              <button
                key={row.id}
                type="button"
                onClick={() => onSelectPanel(row.id)}
                className={`w-full rounded-2xl bg-white px-5 py-4 flex items-start gap-4 text-left cursor-pointer transition-all ${
                  active
                    ? 'border-2 border-neutral-900'
                    : 'border border-neutral-200 hover:border-neutral-400'
                }`}
              >
                <span className="mt-0.5">{row.icon}</span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-neutral-900">{row.title}</p>
                  {row.subtitle && (
                    <p className="text-xs text-neutral-500 mt-0.5 line-clamp-2">{row.subtitle}</p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="text-base font-semibold text-neutral-900">Additional rules</h3>
        <p className="text-xs text-neutral-500 mt-1">
          If there&apos;s anything else you expect guests to do during their stay, add it here.{' '}
          <button
            type="button"
            onClick={() =>
              void showAppAlert({
                variant: 'info',
                title: 'Additional house rules',
                message:
                  'Additional rules are shown to guests before they book and in their trip guide. Keep rules clear, fair, and compliant with local laws.',
              })
            }
            className="underline font-medium text-neutral-800 cursor-pointer"
          >
            Learn more
          </button>
        </p>

        <div className="mt-4 space-y-2.5">
          {[
            {
              id: 'during-stay' as HouseRulePanelId,
              title: 'During the stay',
              subtitle: rules.duringStay.trim() || 'Add details',
              icon: <Home className="w-5 h-5 text-neutral-700 shrink-0" />,
            },
            {
              id: 'before-checkout' as HouseRulePanelId,
              title: 'Before checkout',
              subtitle: rules.beforeCheckout.trim() || 'Add details',
              icon: <DoorClosed className="w-5 h-5 text-neutral-700 shrink-0" />,
            },
          ].map((row) => {
            const active = selectedPanel === row.id;
            return (
              <button
                key={row.id}
                type="button"
                onClick={() => onSelectPanel(row.id)}
                className={`w-full rounded-2xl bg-white px-5 py-4 flex items-start gap-4 text-left cursor-pointer transition-all ${
                  active
                    ? 'border-2 border-neutral-900'
                    : 'border border-neutral-200 hover:border-neutral-400'
                }`}
              >
                <span className="mt-0.5">{row.icon}</span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-neutral-900">{row.title}</p>
                  <p className="text-xs text-neutral-500 mt-0.5 line-clamp-2">{row.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onSelectPanel('fines')}
          className="mt-4 w-full rounded-2xl bg-neutral-100 hover:bg-neutral-200/70 px-5 py-4 text-left cursor-pointer transition-colors"
        >
          <p className="text-xs text-neutral-600 leading-relaxed">
            Let guests know about any fines that could be charged by your local government or
            homeowners&apos; association (HOA).
          </p>
          <p className="text-xs font-semibold text-neutral-900 underline mt-1">
            {rules.finesDetails.trim() ? 'Edit details' : 'Add details'}
          </p>
        </button>
      </div>
    </div>
  );

  if (!selectedPanel) {
    return (
      <div className="max-w-2xl">
        <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-900 tracking-tight mb-6">
          House rules
        </h2>
        {renderLeftList()}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-[75vh]">
      <div className="lg:col-span-5 lg:border-r lg:border-neutral-200 lg:pr-8">
        <div className="flex items-center gap-3 mb-6">
          <button
            type="button"
            onClick={() => onSelectPanel(null)}
            aria-label="Back to house rules"
            className="w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-800 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h2 className="text-2xl font-semibold text-neutral-900">House rules</h2>
        </div>
        {renderLeftList()}
      </div>

      <div className="lg:col-span-7">
        {selectedPanel === 'guests' && (
          <MaximumGuestsEditor
            savedGuestCapacity={guestCapacity}
            onSaveGuestCapacity={async (next) => {
              const ok = await onSaveGuestCapacity(next);
              if (ok) onSelectPanel(null);
              return ok;
            }}
          />
        )}
        {selectedPanel === 'pets' && (
          <RadioChoicePanel
            title="Pets"
            subtitle="You can refuse pets but generally must accommodate service animals."
            learnMoreText="Assistance/service animals are generally accommodated under platform accessibility standards."
            options={[
              { value: 'false', label: 'Not allowed' },
              { value: 'true', label: 'Allowed' },
            ]}
            savedValue={rules.petsAllowed === null ? null : String(rules.petsAllowed)}
            isSaving={isSaving}
            onRemove={() => void saveRule({ petsAllowed: null })}
            onSave={(val) => void saveRule({ petsAllowed: val === 'true' })}
          />
        )}
        {selectedPanel === 'smoking' && (
          <RadioChoicePanel
            title="Smoking"
            subtitle="This rule includes vaping and e-cigarettes."
            options={[
              { value: 'NOT_ALLOWED', label: 'Not allowed' },
              { value: 'ALLOWED', label: 'Allowed' },
              { value: 'OUTDOORS_ONLY', label: 'Allowed outdoors only' },
            ]}
            savedValue={rules.smokingPolicy}
            isSaving={isSaving}
            onRemove={() => void saveRule({ smokingPolicy: null })}
            onSave={(val) => void saveRule({ smokingPolicy: val as SmokingPolicyValue })}
          />
        )}
        {selectedPanel === 'quiet-hours' && (
          <QuietHoursPanel
            start={rules.quietHoursStart}
            end={rules.quietHoursEnd}
            isSaving={isSaving}
            onRemove={() => void saveRule({ quietHoursStart: null, quietHoursEnd: null })}
            onSave={(s, e) => void saveRule({ quietHoursStart: s, quietHoursEnd: e })}
          />
        )}
        {selectedPanel === 'events' && (
          <RadioChoicePanel
            title="Events"
            options={[
              { value: 'false', label: 'Not allowed' },
              { value: 'true', label: 'Allowed' },
            ]}
            savedValue={rules.eventsAllowed === null ? null : String(rules.eventsAllowed)}
            isSaving={isSaving}
            onRemove={() => void saveRule({ eventsAllowed: null })}
            onSave={(val) => void saveRule({ eventsAllowed: val === 'true' })}
          />
        )}
        {selectedPanel === 'commercial-photography' && (
          <RadioChoicePanel
            title="Commercial photography"
            subtitle="This rule includes commercial filming."
            options={[
              { value: 'false', label: 'Not allowed' },
              { value: 'true', label: 'Allowed' },
            ]}
            savedValue={
              rules.commercialPhotographyAllowed === null
                ? null
                : String(rules.commercialPhotographyAllowed)
            }
            isSaving={isSaving}
            onRemove={() => void saveRule({ commercialPhotographyAllowed: null })}
            onSave={(val) => void saveRule({ commercialPhotographyAllowed: val === 'true' })}
          />
        )}
        {selectedPanel === 'lock-up' && (
          <LockUpPanel
            rules={rules}
            isSaving={isSaving}
            onRemove={() => void saveRule({ lockUpRequired: null, lockUpInstructions: '' })}
            onSave={(req, instr) =>
              void saveRule({ lockUpRequired: req, lockUpInstructions: instr })
            }
          />
        )}
        {selectedPanel === 'during-stay' && (
          <AdditionalRuleTextPanel
            title="During the stay"
            placeholder="Share clear house rules guests should follow during their stay (e.g. quiet hours, society gate timings, ID rules)."
            tipsMessage="Use short bullet points for noise limits, unregistered visitors, gate timings, or local police/ID verification rules."
            savedValue={rules.duringStay}
            isSaving={isSaving}
            onCancel={() => onSelectPanel(null)}
            onSave={(val) => void saveRule({ duringStay: val })}
          />
        )}
        {selectedPanel === 'before-checkout' && (
          <AdditionalRuleTextPanel
            title="Before checkout"
            placeholder="Share checkout steps for guests (e.g. turn off AC & lights, lock main door, return keys to lockbox)."
            tipsMessage="Keep checkout instructions brief and easy to follow—such as turning off appliances, locking doors, and returning keys."
            savedValue={rules.beforeCheckout}
            isSaving={isSaving}
            onCancel={() => onSelectPanel(null)}
            onSave={(val) => void saveRule({ beforeCheckout: val })}
          />
        )}
        {selectedPanel === 'fines' && (
          <AdditionalRuleTextPanel
            title="Government & HOA fines"
            placeholder="Describe any fines that could be charged by your local government or homeowners' association (HOA)."
            tipsMessage="Clearly state any official society/HOA or municipal penalties (e.g. noise violations, improper parking, littering)."
            savedValue={rules.finesDetails}
            isSaving={isSaving}
            onCancel={() => onSelectPanel(null)}
            onSave={(val) => void saveRule({ finesDetails: val })}
          />
        )}
      </div>
    </div>
  );
};
