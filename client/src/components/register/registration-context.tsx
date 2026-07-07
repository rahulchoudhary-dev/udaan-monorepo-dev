'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import * as Yup from 'yup';
import type { Bilingual } from '@/constants/site';
import { TOTAL_STEPS } from '@/constants/employer-registration';
import type { CreateOrganizationPayload } from '@/services/organizations.service';

/* -------------------------------------------------------------- data model */

export interface LocationEntry {
  address: string;
  stateId: string; // id of the selected state (drives district loading)
  state: string; // state name
  districtId: string; // id of the selected district (stored as reference)
  district: string; // district name (from API, cascaded on state)
  city: string; // town — manual free-text entry
  area: string; // optional locality
  pincode: string;
}

export interface EmployerFormData {
  // Step 1 — account & verification
  mobile: string;
  otpVerified: boolean;
  whatsappSameAsMobile: boolean;
  whatsapp: string;
  email: string;
  password: string;
  confirmPassword: string;
  preferredLanguage: 'en' | 'hi';
  // Step 2 — organization
  orgName: string;
  category: string;
  orgSize: string;
  yearEstablished: string;
  about: string;
  website: string;
  logoName: string;
  premisesPhotoName: string;
  // Step 3 — location
  locations: LocationEntry[];
  // Step 4 — contact person
  contactName: string;
  designation: string;
  contactNumber: string;
  contactEmail: string;
  preferredContactMethod: string;
  preferredTimings: string;
  // Step 5 — hiring needs & perks
  roles: string[];
  employmentTypes: string[];
  salaryMin: string;
  salaryMax: string;
  shiftPatterns: string[];
  perks: string[];
  otherPerks: string;
  // Step 6 — verification & agreement
  legalEntityType: string;
  gstin: string;
  udyam: string;
  pan: string;
  licenseNumber: string;
  authorizedPersonName: string;
  idProofName: string;
  agreeTerms: boolean;
  consentContact: boolean;
}

export const emptyLocation = (): LocationEntry => ({
  address: '',
  stateId: '',
  state: '',
  districtId: '',
  district: '',
  city: '',
  area: '',
  pincode: '',
});

const initialFormData: EmployerFormData = {
  mobile: '',
  otpVerified: false,
  whatsappSameAsMobile: true,
  whatsapp: '',
  email: '',
  password: '',
  confirmPassword: '',
  preferredLanguage: 'en',
  orgName: '',
  category: '',
  orgSize: '',
  yearEstablished: '',
  about: '',
  website: '',
  logoName: '',
  premisesPhotoName: '',
  locations: [emptyLocation()],
  contactName: '',
  designation: '',
  contactNumber: '',
  contactEmail: '',
  preferredContactMethod: '',
  preferredTimings: '',
  roles: [],
  employmentTypes: [],
  salaryMin: '',
  salaryMax: '',
  shiftPatterns: [],
  perks: [],
  otherPerks: '',
  legalEntityType: '',
  gstin: '',
  udyam: '',
  pan: '',
  licenseNumber: '',
  authorizedPersonName: '',
  idProofName: '',
  agreeTerms: false,
  consentContact: true,
};

/* ------------------------------------------------- validation (Yup schemas) */

const MOBILE_RE = /^[6-9]\d{9}$/;
const PIN_RE = /^\d{6}$/;
const GSTIN_RE = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][0-9A-Z]Z[0-9A-Z]$/;
const PAN_RE = /^[A-Z]{5}[0-9]{4}[A-Z]$/;

// Yup `message` values are keys resolved to bilingual strings via ERR below.
const ERR: Record<string, Bilingual> = {
  mobileReq: { en: 'Mobile number is required', hi: 'मोबाइल नंबर ज़रूरी है' },
  mobileBad: { en: 'Enter a valid 10-digit mobile number', hi: 'मान्य 10 अंकों का मोबाइल नंबर दर्ज करें' },
  otpRequired: { en: 'Please verify your mobile number', hi: 'कृपया अपना मोबाइल नंबर सत्यापित करें' },
  email: { en: 'Enter a valid email address', hi: 'मान्य ईमेल पता दर्ज करें' },
  passwordShort: { en: 'Use at least 6 characters', hi: 'कम से कम 6 अक्षर इस्तेमाल करें' },
  passwordMismatch: { en: 'Passwords do not match', hi: 'पासवर्ड मेल नहीं खाते' },
  orgName: { en: 'Organization name is required', hi: 'संस्था का नाम ज़रूरी है' },
  category: { en: 'Please choose a category', hi: 'कृपया एक श्रेणी चुनें' },
  contactName: { en: 'Contact person name is required', hi: 'संपर्क व्यक्ति का नाम ज़रूरी है' },
  gstin: { en: 'GSTIN should be 15 characters (e.g. 22AAAAA0000A1Z5)', hi: 'GSTIN 15 अक्षरों का होना चाहिए (जैसे 22AAAAA0000A1Z5)' },
  pan: { en: 'PAN should look like AAAAA0000A', hi: 'PAN ऐसा होना चाहिए: AAAAA0000A' },
  required: { en: 'This field is required', hi: 'यह जानकारी ज़रूरी है' },
  pincode: { en: 'Enter a valid 6-digit pincode', hi: 'मान्य 6 अंकों का पिनकोड दर्ज करें' },
  agree: { en: 'Please accept the terms to continue', hi: 'जारी रखने के लिए शर्तें स्वीकार करें' },
};

const mapErr = (key?: string): Bilingual | undefined =>
  key ? (ERR[key] ?? ERR.required) : undefined;

const optionalMobile = Yup.string().matches(MOBILE_RE, {
  message: 'mobileBad',
  excludeEmptyString: true,
});

// One schema per step. Step index 2 (location) and 4 (hiring) have no
// object-level required fields (location is validated separately).
const STEP_SCHEMAS = [
  // 0 — account & verification (strong: OTP + matching password block Next)
  Yup.object({
    mobile: Yup.string().required('mobileReq').matches(MOBILE_RE, 'mobileBad'),
    otpVerified: Yup.boolean().oneOf([true], 'otpRequired'),
    whatsappSameAsMobile: Yup.boolean(),
    whatsapp: Yup.string().when('whatsappSameAsMobile', {
      is: false,
      then: (schema) =>
        schema.matches(MOBILE_RE, { message: 'mobileBad', excludeEmptyString: true }),
      otherwise: (schema) => schema,
    }),
    email: Yup.string().email('email'),
    password: Yup.string().test('pw-min', 'passwordShort', (v) => !v || v.length >= 6),
    confirmPassword: Yup.string().test('pw-match', 'passwordMismatch', function (v) {
      const { password } = this.parent as { password?: string };
      return !password || v === password;
    }),
  }),
  // 1 — organization
  Yup.object({
    orgName: Yup.string().trim().required('orgName'),
    category: Yup.string().required('category'),
  }),
  // 2 — location (validated via locationSchema on the primary entry)
  Yup.object({}),
  // 3 — contact person
  Yup.object({
    contactName: Yup.string().trim().required('contactName'),
    contactNumber: optionalMobile,
    contactEmail: Yup.string().email('email'),
  }),
  // 4 — hiring needs & perks (all optional)
  Yup.object({}),
  // 5 — verification & agreement
  Yup.object({
    gstin: Yup.string().matches(GSTIN_RE, { message: 'gstin', excludeEmptyString: true }),
    pan: Yup.string().matches(PAN_RE, { message: 'pan', excludeEmptyString: true }),
    agreeTerms: Yup.boolean().oneOf([true], 'agree'),
  }),
];

const locationSchema = Yup.object({
  address: Yup.string().trim().required('required'),
  state: Yup.string().required('required'),
  district: Yup.string().required('required'),
  city: Yup.string().trim().required('required'),
  area: Yup.string(),
  pincode: Yup.string().required('required').matches(PIN_RE, 'pincode'),
});

function isStepValid(step: number, data: EmployerFormData): boolean {
  if (step === 2) return locationSchema.isValidSync(data.locations[0]);
  return STEP_SCHEMAS[step].isValidSync(data);
}

function fieldErrorKey(
  step: number,
  field: keyof EmployerFormData,
  data: EmployerFormData
): string | undefined {
  try {
    STEP_SCHEMAS[step].validateSyncAt(field as string, data);
    return undefined;
  } catch (error) {
    return (error as Yup.ValidationError).message;
  }
}

function locationErrorKey(field: keyof LocationEntry, loc: LocationEntry): string | undefined {
  try {
    locationSchema.validateSyncAt(field as string, loc);
    return undefined;
  } catch (error) {
    return (error as Yup.ValidationError).message;
  }
}

/* ------------------------------------------------- completeness & verified */

const has = (v: string) => v.trim().length > 0;

function completenessOf(data: EmployerFormData): number {
  const loc = data.locations[0];
  const checks: boolean[] = [
    has(data.mobile),
    data.otpVerified,
    has(data.email) || has(data.whatsapp),
    has(data.password),
    has(data.orgName),
    has(data.category),
    has(data.orgSize),
    has(data.yearEstablished),
    has(data.about),
    has(data.website),
    has(data.logoName),
    has(data.premisesPhotoName),
    has(loc.address),
    has(loc.state),
    has(loc.district),
    has(loc.city),
    has(loc.pincode),
    has(data.contactName),
    has(data.designation),
    has(data.contactNumber),
    has(data.preferredContactMethod),
    has(data.preferredTimings),
    data.roles.length > 0,
    data.employmentTypes.length > 0,
    has(data.salaryMin) && has(data.salaryMax),
    data.shiftPatterns.length > 0,
    data.perks.length > 0,
    has(data.legalEntityType),
    has(data.gstin),
    has(data.udyam),
    has(data.pan),
    has(data.licenseNumber),
    has(data.authorizedPersonName),
    has(data.idProofName),
    data.agreeTerms,
  ];
  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}

function isVerifiedUnlocked(data: EmployerFormData): boolean {
  const hasDoc = has(data.gstin) || has(data.pan) || has(data.udyam) || has(data.licenseNumber);
  const hasPhoto = has(data.premisesPhotoName) || has(data.logoName);
  return data.otpVerified && hasDoc && hasPhoto && has(data.idProofName);
}

/* ----------------------------------------------------------------- context */

interface RegistrationContextValue {
  data: EmployerFormData;
  setField: <K extends keyof EmployerFormData>(field: K, value: EmployerFormData[K]) => void;
  toggleArrayValue: (field: 'roles' | 'employmentTypes' | 'shiftPatterns' | 'perks', value: string) => void;
  setLocationField: (index: number, field: keyof LocationEntry, value: string) => void;
  setLocationState: (index: number, stateId: string, stateName: string) => void;
  setLocationDistrict: (index: number, districtId: string, districtName: string) => void;
  addLocation: () => void;
  removeLocation: (index: number) => void;

  step: number;
  maxReached: number;
  canProceed: boolean;
  goNext: () => void;
  goBack: () => void;
  goTo: (index: number) => void;

  markTouched: (key: string) => void;
  fieldError: (field: keyof EmployerFormData) => Bilingual | undefined;
  locationError: (index: number, field: keyof LocationEntry) => Bilingual | undefined;
  agreeError: () => Bilingual | undefined;

  completeness: number;
  verifiedUnlocked: boolean;

  otpSent: boolean;
  otpValue: string;
  setOtpValue: (v: string) => void;
  sendOtp: () => void;
  verifyOtp: () => void;

  submitted: boolean;
  validateAll: () => boolean;
  buildPayload: () => CreateOrganizationPayload;
  markSubmitted: () => void;
  justSaved: boolean;
  saveForLater: () => void;
}

const RegistrationContext = createContext<RegistrationContextValue | undefined>(undefined);

const STORAGE_KEY = 'udaan-employer-registration';
const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

export function RegistrationProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<EmployerFormData>(initialFormData);
  const [step, setStep] = useState(0);
  const [maxReached, setMaxReached] = useState(0);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [attempted, setAttempted] = useState<Record<number, boolean>>({});
  const [otpSent, setOtpSent] = useState(false);
  const [otpValue, setOtpValue] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Restore a saved draft on mount (deferred to avoid a hydration mismatch).
  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const id = requestAnimationFrame(() => {
      if (raw) {
        try {
          const parsed = JSON.parse(raw) as { data?: Partial<EmployerFormData>; step?: number };
          if (parsed.data) {
            const restored: EmployerFormData = {
              ...initialFormData,
              ...parsed.data,
              locations:
                parsed.data.locations && parsed.data.locations.length > 0
                  ? parsed.data.locations
                  : initialFormData.locations,
            };
            setData(restored);
            const savedStep = Math.min(Math.max(parsed.step ?? 0, 0), TOTAL_STEPS - 1);
            setStep(savedStep);
            setMaxReached(savedStep);
          }
        } catch {
          /* ignore corrupt draft */
        }
      }
      setHydrated(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  // Auto-save after hydration so we never clobber a saved draft on first render.
  useEffect(() => {
    if (!hydrated || submitted) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ data, step }));
  }, [data, step, hydrated, submitted]);

  const setField = useCallback(
    <K extends keyof EmployerFormData>(field: K, value: EmployerFormData[K]) => {
      setData((prev) => {
        const next = { ...prev, [field]: value };
        if (field === 'mobile') next.otpVerified = false;
        return next;
      });
      if (field === 'mobile') {
        setOtpSent(false);
        setOtpValue('');
      }
    },
    []
  );

  const toggleArrayValue = useCallback(
    (field: 'roles' | 'employmentTypes' | 'shiftPatterns' | 'perks', value: string) => {
      setData((prev) => {
        const list = prev[field];
        return {
          ...prev,
          [field]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value],
        };
      });
    },
    []
  );

  const setLocationField = useCallback(
    (index: number, field: keyof LocationEntry, value: string) => {
      setData((prev) => ({
        ...prev,
        locations: prev.locations.map((loc, i) => (i === index ? { ...loc, [field]: value } : loc)),
      }));
    },
    []
  );

  // Selecting a state resets the dependent district.
  const setLocationState = useCallback((index: number, stateId: string, stateName: string) => {
    setData((prev) => ({
      ...prev,
      locations: prev.locations.map((loc, i) =>
        i === index ? { ...loc, stateId, state: stateName, districtId: '', district: '' } : loc
      ),
    }));
  }, []);

  const setLocationDistrict = useCallback(
    (index: number, districtId: string, districtName: string) => {
      setData((prev) => ({
        ...prev,
        locations: prev.locations.map((loc, i) =>
          i === index ? { ...loc, districtId, district: districtName } : loc
        ),
      }));
    },
    []
  );

  const addLocation = useCallback(() => {
    setData((prev) => ({ ...prev, locations: [...prev.locations, emptyLocation()] }));
  }, []);

  const removeLocation = useCallback((index: number) => {
    setData((prev) => ({ ...prev, locations: prev.locations.filter((_, i) => i !== index) }));
  }, []);

  const markTouched = useCallback((key: string) => {
    setTouched((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  }, []);

  const canProceed = useMemo(() => isStepValid(step, data), [step, data]);
  const completeness = useMemo(() => completenessOf(data), [data]);
  const verifiedUnlocked = useMemo(() => isVerifiedUnlocked(data), [data]);

  const showFor = useCallback(
    (key: string, stepIndex: number) => Boolean(touched[key]) || Boolean(attempted[stepIndex]),
    [touched, attempted]
  );

  const fieldError = useCallback(
    (field: keyof EmployerFormData) =>
      showFor(field, step) ? mapErr(fieldErrorKey(step, field, data)) : undefined,
    [showFor, step, data]
  );

  const locationError = useCallback(
    (index: number, field: keyof LocationEntry) => {
      if (index !== 0) return undefined; // only the primary location is required
      return showFor(`loc.${index}.${field}`, 2)
        ? mapErr(locationErrorKey(field, data.locations[index]))
        : undefined;
    },
    [showFor, data]
  );

  const agreeError = useCallback(
    () => (showFor('agreeTerms', 5) && !data.agreeTerms ? ERR.agree : undefined),
    [showFor, data]
  );

  const goNext = useCallback(() => {
    if (!isStepValid(step, data)) {
      setAttempted((a) => ({ ...a, [step]: true }));
      return;
    }
    const next = Math.min(step + 1, TOTAL_STEPS - 1);
    setStep(next);
    setMaxReached((m) => Math.max(m, next));
    scrollToTop();
  }, [step, data]);

  const goBack = useCallback(() => {
    setStep((s) => Math.max(s - 1, 0));
    scrollToTop();
  }, []);

  const goTo = useCallback(
    (index: number) => {
      if (index <= maxReached) {
        setStep(index);
        scrollToTop();
      }
    },
    [maxReached]
  );

  const sendOtp = useCallback(() => {
    if (!MOBILE_RE.test(data.mobile)) {
      setAttempted((a) => ({ ...a, 0: true }));
      setTouched((t) => ({ ...t, mobile: true }));
      return;
    }
    setOtpSent(true);
  }, [data.mobile]);

  const verifyOtp = useCallback(() => {
    if (/^\d{6}$/.test(otpValue)) {
      setData((prev) => ({ ...prev, otpVerified: true }));
    }
  }, [otpValue]);

  // Validates every step; on the first invalid one, jumps there and reveals
  // its errors. Returns whether the whole form is valid.
  const validateAll = useCallback((): boolean => {
    for (let s = 0; s < TOTAL_STEPS; s += 1) {
      if (!isStepValid(s, data)) {
        setAttempted((a) => ({ ...a, [s]: true }));
        setStep(s);
        scrollToTop();
        return false;
      }
    }
    return true;
  }, [data]);

  const buildPayload = useCallback((): CreateOrganizationPayload => {
    const num = (v: string) => (v.trim() ? Number(v) : null);
    const orNull = (v: string) => (v.trim() ? v.trim() : null);
    return {
      mobile: data.mobile,
      whatsapp: data.whatsappSameAsMobile ? data.mobile : orNull(data.whatsapp),
      email: orNull(data.email),
      password: data.password ? data.password : null,
      preferredLanguage: data.preferredLanguage,
      name: data.orgName.trim(),
      businessCategory: data.category,
      organizationSize: orNull(data.orgSize),
      yearEstablished: orNull(data.yearEstablished),
      about: orNull(data.about),
      website: orNull(data.website),
      logoName: orNull(data.logoName),
      premisesPhotoName: orNull(data.premisesPhotoName),
      contactName: data.contactName.trim(),
      designation: orNull(data.designation),
      contactNumber: orNull(data.contactNumber),
      contactEmail: orNull(data.contactEmail),
      preferredContactMethod: orNull(data.preferredContactMethod),
      preferredTimings: orNull(data.preferredTimings),
      salaryMin: num(data.salaryMin),
      salaryMax: num(data.salaryMax),
      otherPerks: orNull(data.otherPerks),
      roles: data.roles,
      employmentTypes: data.employmentTypes,
      shiftPatterns: data.shiftPatterns,
      perks: data.perks,
      legalEntityType: orNull(data.legalEntityType),
      gstin: orNull(data.gstin),
      udyam: orNull(data.udyam),
      pan: orNull(data.pan),
      licenseNumber: orNull(data.licenseNumber),
      authorizedPersonName: orNull(data.authorizedPersonName),
      idProofName: orNull(data.idProofName),
      agreeTerms: data.agreeTerms,
      consentContact: data.consentContact,
      locations: data.locations
        .filter((l) => l.address.trim())
        .map((l, index) => ({
          address: l.address.trim(),
          stateId: l.stateId ? Number(l.stateId) : null,
          districtId: l.districtId ? Number(l.districtId) : null,
          city: orNull(l.city),
          area: orNull(l.area),
          pincode: orNull(l.pincode),
          isPrimary: index === 0,
        })),
    };
  }, [data]);

  const markSubmitted = useCallback(() => {
    setSubmitted(true);
    window.localStorage.removeItem(STORAGE_KEY);
  }, []);

  const saveForLater = useCallback(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ data, step }));
    setJustSaved(true);
    window.setTimeout(() => setJustSaved(false), 2600);
  }, [data, step]);

  const value: RegistrationContextValue = {
    data,
    setField,
    toggleArrayValue,
    setLocationField,
    setLocationState,
    setLocationDistrict,
    addLocation,
    removeLocation,
    step,
    maxReached,
    canProceed,
    goNext,
    goBack,
    goTo,
    markTouched,
    fieldError,
    locationError,
    agreeError,
    completeness,
    verifiedUnlocked,
    otpSent,
    otpValue,
    setOtpValue,
    sendOtp,
    verifyOtp,
    submitted,
    validateAll,
    buildPayload,
    markSubmitted,
    justSaved,
    saveForLater,
  };

  return <RegistrationContext.Provider value={value}>{children}</RegistrationContext.Provider>;
}

export function useRegistration(): RegistrationContextValue {
  const ctx = useContext(RegistrationContext);
  if (!ctx) {
    throw new Error('useRegistration must be used within a RegistrationProvider');
  }
  return ctx;
}
