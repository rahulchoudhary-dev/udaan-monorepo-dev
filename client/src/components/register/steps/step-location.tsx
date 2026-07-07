'use client';

import { useState } from 'react';
import type { Bilingual } from '@/constants/site';
import type { ApiState } from '@/services/locations.service';
import type { LocationEntry } from '../registration-context';
import { useLanguage } from '@/components/landing/language-context';
import { useStates, useDistricts } from '@/hooks/use-locations';
import { useRegistration } from '../registration-context';
import { TextInput, TextArea, SelectField, Button } from '../form-controls';
import {
  HomeIcon,
  MapPinIcon,
  CrosshairIcon,
  PlusIcon,
  TrashIcon,
  CheckIcon,
} from '@/components/landing/icons';
import { StepIntro } from './step-intro';

export function StepLocation() {
  const { t } = useLanguage();
  const {
    data,
    setLocationField,
    setLocationState,
    setLocationDistrict,
    locationError,
    markTouched,
    addLocation,
    removeLocation,
  } = useRegistration();
  const { data: states = [], isLoading: statesLoading } = useStates();
  const tErr = (e?: Bilingual) => (e ? t(e.en, e.hi) : undefined);

  return (
    <div className="flex flex-col gap-6">
      <StepIntro
        title={t('Location', 'स्थान')}
        subtitle={t(
          'We use this to show your jobs to workers living nearby.',
          'हम इससे आपकी नौकरियाँ पास रहने वाले कामगारों को दिखाते हैं।'
        )}
      />

      {data.locations.map((loc, index) => (
        <LocationCard
          key={index}
          index={index}
          loc={loc}
          primary={index === 0}
          states={states}
          statesLoading={statesLoading}
          onField={(field, value) => setLocationField(index, field, value)}
          onStateChange={(stateId, stateName) => setLocationState(index, stateId, stateName)}
          onDistrictChange={(districtId, districtName) =>
            setLocationDistrict(index, districtId, districtName)
          }
          onBlurField={(field) => markTouched(`loc.${index}.${field}`)}
          error={(field) => tErr(locationError(index, field))}
          onRemove={() => removeLocation(index)}
        />
      ))}

      <div>
        <Button variant="outline" onClick={addLocation}>
          <PlusIcon className="h-5 w-5" />
          {t('Add another branch / location', 'एक और शाखा / स्थान जोड़ें')}
        </Button>
      </div>
    </div>
  );
}

function LocationCard({
  index,
  loc,
  primary,
  states,
  statesLoading,
  onField,
  onStateChange,
  onDistrictChange,
  onBlurField,
  error,
  onRemove,
}: {
  index: number;
  loc: LocationEntry;
  primary: boolean;
  states: ApiState[];
  statesLoading: boolean;
  onField: (field: keyof LocationEntry, value: string) => void;
  onStateChange: (stateId: string, stateName: string) => void;
  onDistrictChange: (districtId: string, districtName: string) => void;
  onBlurField: (field: keyof LocationEntry) => void;
  error: (field: keyof LocationEntry) => string | undefined;
  onRemove: () => void;
}) {
  const { t } = useLanguage();
  const selectedStateId = loc.stateId ? Number(loc.stateId) : null;
  const { data: districts = [], isLoading: districtsLoading } = useDistricts(selectedStateId);

  return (
    <div className="rounded-2xl border border-brand-100 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="inline-flex items-center gap-2 text-sm font-bold text-ink">
          <MapPinIcon className="h-5 w-5 text-brand-700" />
          {primary ? t('Main location', 'मुख्य स्थान') : `${t('Branch', 'शाखा')} ${index}`}
        </h3>
        {!primary && (
          <button
            type="button"
            onClick={onRemove}
            aria-label={t('Remove this branch', 'यह शाखा हटाएं')}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-soft transition hover:bg-red-50 hover:text-red-600"
          >
            <TrashIcon className="h-5 w-5" />
          </button>
        )}
      </div>

      <div className="flex flex-col gap-4">
        <TextArea
          id={`address-${index}`}
          required={primary}
          label={t('Full address', 'पूरा पता')}
          placeholder={t('Shop no., building, street…', 'दुकान नं., इमारत, गली…')}
          value={loc.address}
          onChange={(e) => onField('address', e.target.value)}
          onBlur={() => onBlurField('address')}
          error={error('address')}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {/* State — from API */}
          <SelectField
            id={`state-${index}`}
            required={primary}
            label={t('State', 'राज्य')}
            placeholder={statesLoading ? t('Loading…', 'लोड हो रहा है…') : t('Select state', 'राज्य चुनें')}
            value={loc.stateId}
            disabled={statesLoading}
            onChange={(v) => {
              const state = states.find((s) => String(s.id) === v);
              onStateChange(v, state ? state.name : '');
              onBlurField('state');
            }}
            options={states.map((s) => ({ value: String(s.id), label: s.name }))}
            error={error('state')}
          />

          {/* District — cascades on state */}
          <SelectField
            id={`district-${index}`}
            required={primary}
            label={t('District', 'जिला')}
            placeholder={
              !loc.stateId
                ? t('Select a state first', 'पहले राज्य चुनें')
                : districtsLoading
                  ? t('Loading…', 'लोड हो रहा है…')
                  : t('Select district', 'जिला चुनें')
            }
            value={loc.districtId}
            disabled={!loc.stateId || districtsLoading}
            onChange={(v) => {
              const district = districts.find((d) => String(d.id) === v);
              onDistrictChange(v, district ? district.name : '');
              onBlurField('district');
            }}
            options={districts.map((d) => ({ value: String(d.id), label: d.name }))}
            error={error('district')}
          />

          {/* City / Town — manual entry */}
          <TextInput
            id={`city-${index}`}
            required={primary}
            label={t('City / Town', 'शहर / कस्बा')}
            hint={t('Type your town or city.', 'अपना कस्बा या शहर लिखें।')}
            placeholder={t('e.g. Mhow', 'जैसे महू')}
            value={loc.city}
            onChange={(e) => onField('city', e.target.value)}
            onBlur={() => onBlurField('city')}
            error={error('city')}
          />

          <TextInput
            id={`area-${index}`}
            icon={HomeIcon}
            label={t('Area / locality (optional)', 'एरिया / मोहल्ला (वैकल्पिक)')}
            placeholder={t('e.g. Rajwada', 'जैसे राजवाड़ा')}
            value={loc.area}
            onChange={(e) => onField('area', e.target.value)}
          />

          <TextInput
            id={`pincode-${index}`}
            type="text"
            inputMode="numeric"
            maxLength={6}
            required={primary}
            label={t('Pincode', 'पिनकोड')}
            placeholder="452001"
            value={loc.pincode}
            onChange={(e) => onField('pincode', e.target.value.replace(/\D/g, ''))}
            onBlur={() => onBlurField('pincode')}
            error={error('pincode')}
          />
        </div>

        {primary && <MapPicker />}
      </div>
    </div>
  );
}

/** Placeholder map picker with a "use current location" action. */
function MapPicker() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<'idle' | 'locating' | 'done' | 'error'>('idle');

  const useCurrentLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setStatus('error');
      return;
    }
    setStatus('locating');
    navigator.geolocation.getCurrentPosition(
      () => setStatus('done'),
      () => setStatus('error')
    );
  };

  return (
    <div>
      <span className="text-sm font-semibold text-ink">
        {t('Pin your location on the map', 'नक्शे पर अपना स्थान पिन करें')}
      </span>
      <div className="relative mt-2 overflow-hidden rounded-2xl border border-brand-100">
        <div
          className="h-40 w-full bg-brand-soft-gradient"
          style={{
            backgroundImage:
              'linear-gradient(0deg, rgba(12,110,101,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(12,110,101,0.08) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
          aria-hidden="true"
        />
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full text-brand-700">
          <MapPinIcon className="h-9 w-9 drop-shadow" />
        </span>
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2">
          <Button variant="primary" className="min-h-11 px-4 py-2 text-sm shadow-lg" onClick={useCurrentLocation}>
            <CrosshairIcon className="h-4 w-4" />
            {status === 'locating'
              ? t('Locating…', 'ढूँढ रहे हैं…')
              : t('Use current location', 'मौजूदा स्थान इस्तेमाल करें')}
          </Button>
        </div>
      </div>
      {status === 'done' && (
        <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-brand-700">
          <CheckIcon className="h-4 w-4" />
          {t('Location captured. You can fine-tune the address above.', 'स्थान मिल गया। आप ऊपर पता ठीक कर सकते हैं।')}
        </p>
      )}
      {status === 'error' && (
        <p className="mt-2 text-xs font-medium text-saffron-700">
          {t(
            'Could not get your location. Please enter the address manually.',
            'आपका स्थान नहीं मिल सका। कृपया पता खुद भरें।'
          )}
        </p>
      )}
    </div>
  );
}
