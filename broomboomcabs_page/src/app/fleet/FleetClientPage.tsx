"use client";

import React, { useState, useMemo, useEffect, useRef, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  ChevronDown,
  ChevronUp,
  Info,
  Check,
  Shield,
  Clock,
  Plus,
  X,
  Edit2,
  Calendar as CalendarIcon,
  ArrowRight,
  ArrowLeftRight,
  Users,
  Snowflake,
  Route,
  SlidersHorizontal,
  RefreshCw,
  MapPin,
  Loader2,
  Search,
  Luggage,
  Star,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { BookingModal } from "@/components/BookingModal";
import { MyBookingsDrawer } from "@/components/MyBookingsDrawer";
import { SearchParams } from "@/components/HeroSearch";
import { RouteTransitionLoader } from "@/components/RouteTransitionLoader";
import { CitySearchPopover } from "@/components/CitySearchPopover";
import { HomeBackExitModal } from "@/components/HomeBackExitModal";
import { api, PricingCalculationResult, AirportRuleItem } from "@/services/api";
import { CITIES, FLEET_CABS } from "@/data/cabsData";

/* -------------------------------------------------------------------------- */
/*                                   TYPES                                    */
/* -------------------------------------------------------------------------- */

interface VehicleItem {
  id: string;
  name: string;
  modelType: string;
  modelBadgeText: string;
  category: "Sedan" | "Suv" | "Tempo";
  modelName: string;
  fuelType: "Cng/diesel" | "Diesel";
  fuelLabel: string;
  seats: number;
  ac: boolean;
  includedKms: number;
  discountPercent: number;
  originalPrice: number;
  discountedPrice: number;
  taxAndFee: number;
  roofCarrierFee?: number;
  imageType: "sedan" | "suv" | "suv-plus" | "tempo";
  extraKmRate?: number;
  extraHourRate?: number;
  waitingFreeMins?: number;
  nightAllowance?: number;
  driverBata?: number;
  advanceAmount?: number;
  dueAmount?: number;
}

type FilterGroup = "cab" | "model" | "fuel";

interface ActiveFilterChip {
  group: FilterGroup;
  value: string;
}

interface StoredFleetState {
  tripType: string;
  fromCity: string;
  toCity: string;
  pickupCoords: { lat: number; lng: number } | null;
  dropCoords: { lat: number; lng: number } | null;
  hourlyPackage: string;
  pickupDateIso: string;
  dropDateIso: string;
  pickupTime: string;
  dropTime: string;
  viaStops: string[];
  selectedCabTypes: string[];
  selectedModels: string[];
  selectedFuelTypes: string[];
}

/* -------------------------------------------------------------------------- */
/*                                 CONSTANTS                                  */
/* -------------------------------------------------------------------------- */

const FLEET_STORAGE_KEY = "broomboom_fleet_search_state";

const TIME_OPTIONS = [
  "06:00 AM", "07:00 AM", "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM",
  "06:00 PM", "07:00 PM", "08:00 PM", "09:00 PM", "10:00 PM", "11:00 PM",
];

const DROP_TIME_OPTIONS = [
  "till 08:00 PM", "till 09:00 PM", "till 09:45 PM", "till 10:30 PM",
  "till 11:45 PM", "till 06:00 AM (Next Day)",
];

const TRIP_TYPES = [
  "Outstation Round-Trip",
  "Outstation One-Way",
  "Airport Transfers",
  "Hourly Rentals",
];

const CAB_TYPE_OPTIONS = ["Sedan", "Suv", "Tempo"] as const;
const FUEL_TYPE_OPTIONS = ["Cng/diesel", "Diesel"] as const;

const HOURLY_PACKAGES = [
  "5 hrs 50 kms",
  "8 hrs 80 kms",
  "10 hrs 100 kms",
  "12 hrs 120 kms",
];

/* ------------------------- Limited-time offer timer ----------------------- */
/* Countdown runs for 3 hours, then automatically restarts the next 3 hours.  */
const OFFER_CYCLE_SECONDS = 3 * 60 * 60; // 3 hours

const getOfferCycleRemaining = (): number => {
  const nowSec = Math.floor(Date.now() / 1000);
  const rem = OFFER_CYCLE_SECONDS - (nowSec % OFFER_CYCLE_SECONDS);
  return rem <= 0 ? OFFER_CYCLE_SECONDS : rem;
};

const formatCountdownPart = (value: number): string =>
  String(value).padStart(2, "0");

/* -------------------------------------------------------------------------- */
/*                              PURE HELPERS                                  */
/* -------------------------------------------------------------------------- */

const normalizeTripType = (raw: string): string => {
  const lower = raw.toLowerCase();
  if (lower.includes("round")) return "Outstation Round-Trip";
  if (lower.includes("hourly") || lower.includes("rental")) return "Hourly Rentals";
  if (lower.includes("airport")) return "Airport Transfers";
  return "Outstation One-Way";
};

const formatDisplayDate = (isoStr: string): string => {
  if (!isoStr) return "Select date";
  const d = new Date(`${isoStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return "Select date";
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
};

const format12Hour = (time24: string): string => {
  if (!time24) return "11:00 AM";
  const [hStr, mStr] = time24.split(":");
  let h = parseInt(hStr, 10);
  const m = mStr || "00";
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12;
  h = h ? h : 12;
  const hDisplay = h < 10 ? `0${h}` : `${h}`;
  return `${hDisplay}:${m} ${ampm}`;
};

const format24Hour = (time12: string): string => {
  if (!time12) return "11:00";
  const cleaned = time12.replace(/^till\s+/i, "").trim();
  const match = cleaned.match(/(\d+):(\d+)\s*(AM|PM)?/i);
  if (!match) return "11:00";
  let h = parseInt(match[1], 10);
  const m = match[2];
  const ampm = (match[3] || "AM").toUpperCase();
  if (ampm === "PM" && h < 12) h += 12;
  if (ampm === "AM" && h === 12) h = 0;
  const hStr = h < 10 ? `0${h}` : `${h}`;
  return `${hStr}:${m}`;
};

const getFleetCategoryBufferMinutes = (tripType?: string): number => {
  if (tripType === "airport") return 15;
  if (tripType === "hourly") return 30;
  return 60;
};

const getCurrentTimeStr = (tripType?: string): string => {
  const d = new Date();
  const fracMinutes = d.getMinutes() + d.getSeconds() / 60;
  const roundedMinutes = Math.ceil(fracMinutes / 15) * 15;
  const buffer = getFleetCategoryBufferMinutes(tripType);
  d.setMinutes(roundedMinutes + buffer, 0, 0);
  const hours = d.getHours();
  const minutes = d.getMinutes();
  const h12 = hours % 12 === 0 ? 12 : hours % 12;
  const ampm = hours < 12 ? "AM" : "PM";
  return `${String(h12).padStart(2, "0")}:${String(minutes).padStart(2, "0")} ${ampm}`;
};

const getCurrentTime24 = (): string => {
  const d = new Date();
  const currentMinutes = d.getMinutes();
  const roundedMinutes = Math.ceil(currentMinutes / 15) * 15;
  d.setMinutes(roundedMinutes, 0, 0);
  const hours = d.getHours();
  const minutes = d.getMinutes();
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
};

const isTimeInPastForToday = (timeStr: string, dateIso: string, tripType?: string): boolean => {
  if (!dateIso || !timeStr) return false;
  const d = new Date();
  const fracMinutes = d.getMinutes() + d.getSeconds() / 60;
  const roundedMinutes = Math.ceil(fracMinutes / 15) * 15;
  const buffer = getFleetCategoryBufferMinutes(tripType);
  const minObj = new Date(d);
  minObj.setMinutes(roundedMinutes + buffer, 0, 0);
  const minDateStr = `${minObj.getFullYear()}-${String(minObj.getMonth() + 1).padStart(2, "0")}-${String(minObj.getDate()).padStart(2, "0")}`;
  if (dateIso < minDateStr) return true;
  if (dateIso > minDateStr) return false;

  const cleaned = timeStr.replace(/^till\s+/i, "").trim();
  const match = cleaned.match(/(\d+):(\d+)\s*(AM|PM)?/i);
  if (!match) return false;
  let h = parseInt(match[1], 10);
  const m = parseInt(match[2], 10);
  const ampm = (match[3] || "AM").toUpperCase();
  if (ampm === "PM" && h < 12) h += 12;
  if (ampm === "AM" && h === 12) h = 0;
  const targetMinutes = h * 60 + m;
  const minMinutes = minObj.getHours() * 60 + minObj.getMinutes();
  return targetMinutes < minMinutes;
};

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/* -------------------------------------------------------------------------- */
/*                            SMALL PRESENTATION                              */
/* -------------------------------------------------------------------------- */

const FieldLabel: React.FC<{ icon?: React.ReactNode; children: React.ReactNode }> = ({
  icon,
  children,
}) => (
  <div className="flex items-center gap-1 text-[10px] uppercase font-bold text-slate-500 tracking-wider">
    <span>{children}</span>
    {icon}
  </div>
);

const SpecPill: React.FC<{ icon: React.ReactNode; label: string }> = ({ icon, label }) => (
  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-semibold">
    {icon}
    {label}
  </span>
);

const FilterRow: React.FC<{
  label: string;
  count: number;
  checked: boolean;
  onChange: () => void;
}> = ({ label, count, checked, onChange }) => (
  <label className="flex items-center justify-between gap-2 cursor-pointer select-none group py-1">
    <span className="flex items-center gap-2.5 min-w-0">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="w-5 h-5 rounded border-slate-300 accent-amber-500 focus:ring-amber-400 cursor-pointer shrink-0"
      />
      <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900 truncate">
        {label}
      </span>
    </span>
    <span className="text-xs font-bold text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded-md shrink-0">
      {count}
    </span>
  </label>
);

const FilterSection: React.FC<{
  title: string;
  open: boolean;
  onToggle: () => void;
  onClear?: () => void;
  hasSelection?: boolean;
  children: React.ReactNode;
}> = ({ title, open, onToggle, onClear, hasSelection, children }) => (
  <div className="py-4 border-b border-slate-100 last:border-b-0">
    <div className="flex items-center justify-between mb-3">
      <span className="text-sm font-bold text-slate-900">{title}</span>
      <div className="flex items-center gap-2">
        {hasSelection && onClear && (
          <button
            type="button"
            onClick={onClear}
            className="text-[10px] font-bold text-slate-400 hover:text-amber-600 uppercase tracking-wider"
          >
            Clear
          </button>
        )}
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          className="text-slate-400 hover:text-amber-500"
        >
          {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>
    </div>
    {open && <div className="space-y-2 pt-0.5">{children}</div>}
  </div>
);

/* --------------------- Limited-Time Offer Banner UI ----------------------- */

const OfferCountdownBanner: React.FC = () => {
  const [remaining, setRemaining] = useState<number>(OFFER_CYCLE_SECONDS);
  const [isMobileOpen, setIsMobileOpen] = useState<boolean>(false);

  useEffect(() => {
    // Sync to the live 3-hour cycle (so refreshes don't reset the timer)
    setRemaining(getOfferCycleRemaining());

    const id = window.setInterval(() => {
      setRemaining((prev) => (prev <= 1 ? OFFER_CYCLE_SECONDS : prev - 1));
    }, 1000);

    return () => window.clearInterval(id);
  }, []);

  const hours = Math.floor(remaining / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;

  const hStr = formatCountdownPart(hours);
  const mStr = formatCountdownPart(minutes);
  const sStr = formatCountdownPart(seconds);

  const timeBox = (value: string, label: string) => (
    <div className="w-11 h-11 sm:w-12 sm:h-12 md:w-[46px] md:h-[44px] rounded-lg bg-white flex flex-col items-center justify-center shadow-sm">
      <span className="text-base sm:text-lg md:text-[18px] font-black text-slate-950 leading-none tabular-nums">
        {value}
      </span>
      <span className="mt-0.5 text-[7.5px] sm:text-[8px] font-bold text-slate-500 uppercase tracking-wider leading-none">
        {label}
      </span>
    </div>
  );

  return (
    <div className="relative overflow-hidden rounded-xl bg-[#0b1220] border border-slate-800 text-white px-3.5 sm:px-5 py-2.5 md:py-2 shadow-sm">
      <div className="pointer-events-none absolute -left-16 -top-20 w-48 h-48 rounded-full bg-amber-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-12 -bottom-20 w-48 h-48 rounded-full bg-amber-400/10 blur-3xl" />

      {/* Mobile compact dropdown trigger */}
      <button
        type="button"
        onClick={() => setIsMobileOpen((prev) => !prev)}
        aria-expanded={isMobileOpen}
        className="relative flex md:hidden w-full items-center justify-between gap-2 text-left cursor-pointer"
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="shrink-0 inline-flex items-center px-2 py-0.5 rounded bg-amber-400 text-slate-950 text-[9px] font-black uppercase tracking-wider leading-none">
            Limited Offer
          </span>
          <span className="text-xs font-extrabold text-white truncate">
            Save up to <span className="text-amber-400">₹1000</span>
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="min-w-[88px] text-center px-3 py-1 rounded-md bg-white text-[11px] font-black text-slate-950 tabular-nums tracking-wider shadow-sm">
            {hStr}:{mStr}:{sStr}
          </span>
          {isMobileOpen ? (
            <ChevronUp className="w-4 h-4 text-amber-400 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-amber-400 shrink-0" />
          )}
        </div>
      </button>

      {/* Full offer content: collapsible on mobile, always shown & compact on desktop */}
      <div
        className={`relative ${
          isMobileOpen
            ? "flex mt-2.5 pt-2.5 border-t border-slate-800/90"
            : "hidden"
        } md:flex md:mt-0 md:pt-0 md:border-t-0 flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4`}
      >
        {/* Left copy */}
        <div className="min-w-0">
          <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded bg-amber-400 text-slate-950 text-[9px] font-black uppercase tracking-wider leading-none shadow-sm">
            Limited Time Offer
          </span>
          <h2 className="md:mt-1 text-sm sm:text-base md:text-[17px] font-black text-white leading-tight tracking-tight">
            Book now and save up to <span className="text-amber-400">₹1000</span> on this trip
          </h2>
          <p className="mt-0.5 text-[11px] text-slate-400 font-medium leading-tight">
            Offer fares are shown on every cab below.
          </p>
        </div>

        {/* Right countdown */}
        <div className="shrink-0 w-full md:w-auto flex flex-col items-center md:items-end justify-center gap-1">
          <span className="text-[10px] font-semibold text-slate-400 tracking-wide leading-none text-center md:text-right">
            Offer ends in
          </span>
          <div className="flex items-center justify-center gap-1.5 sm:gap-2">
            {timeBox(hStr, "Hours")}
            <span className="text-amber-400 font-black text-base sm:text-lg leading-none -mt-1">
              :
            </span>
            {timeBox(mStr, "Min")}
            <span className="text-amber-400 font-black text-base sm:text-lg leading-none -mt-1">
              :
            </span>
            {timeBox(sStr, "Sec")}
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*                                  PAGE                                      */
/* -------------------------------------------------------------------------- */

const FleetPageContent: React.FC = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const isStorageHydrated = useRef(false);

  /* ----------------------------- Search state ----------------------------- */
  const rawTripType = searchParams.get("type") || searchParams.get("tripType") || "Outstation One-Way";
  const [tripType, setTripType] = useState<string>(() => normalizeTripType(rawTripType));
  const [fromCity, setFromCity] = useState<string>(searchParams.get("from") || "");
  const [toCity, setToCity] = useState<string>(searchParams.get("to") || "");

  const [sourceState, setSourceState] = useState<string>("");
  const [pickupCoords, setPickupCoords] = useState<{ lat: number; lng: number } | null>(() => {
    const lat = searchParams.get("pickupLat");
    const lng = searchParams.get("pickupLng");
    return lat && lng ? { lat: parseFloat(lat), lng: parseFloat(lng) } : null;
  });
  const [dropCoords, setDropCoords] = useState<{ lat: number; lng: number } | null>(() => {
    const lat = searchParams.get("dropLat");
    const lng = searchParams.get("dropLng");
    return lat && lng ? { lat: parseFloat(lat), lng: parseFloat(lng) } : null;
  });

  // Hourly package state
  const [hourlyPackage, setHourlyPackage] = useState<string>(
    searchParams.get("package") || HOURLY_PACKAGES[0]
  );

  // Derived flags
  const isRoundTrip = tripType.toLowerCase().includes("round");
  const isHourly = tripType.toLowerCase().includes("hourly") || tripType.toLowerCase().includes("rental");
  const isAirport = tripType.toLowerCase().includes("airport");

  const hasPickup = Boolean(fromCity && fromCity.trim().length > 0);
  const hasDrop = isHourly || Boolean(toCity && toCity.trim().length > 0);
  const hasPickupAndDrop = hasPickup && hasDrop;

  // Update sourceState based on fromCity (name or slug)
  useEffect(() => {
    const lower = fromCity.trim().toLowerCase();
    const byName = CITIES.find((c) => c.name.toLowerCase() === lower);
    const byId = CITIES.find((c) => c.id.toLowerCase() === lower);
    setSourceState(byName?.state ?? byId?.state ?? "");
  }, [fromCity]);

  const getTodayStr = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  const getTomorrowStr = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };

  const [pickupDateIso, setPickupDateIso] = useState<string>(
    searchParams.get("date") || searchParams.get("pickupDate") || getTodayStr()
  );
  const [dropDateIso, setDropDateIso] = useState<string>(
    searchParams.get("dropDate") || searchParams.get("returnDate") || searchParams.get("date") || getTomorrowStr()
  );
  const [pickupTime, setPickupTime] = useState<string>(() => {
    const raw = searchParams.get("time") || searchParams.get("pickupTime");
    const pDate = searchParams.get("date") || searchParams.get("pickupDate") || getTodayStr();
    if (raw && !isTimeInPastForToday(raw, pDate)) {
      return raw;
    }
    return getCurrentTimeStr();
  });
  const [dropTime, setDropTime] = useState<string>(
    searchParams.get("dropTime") || searchParams.get("returnTime") || "till 09:45 PM"
  );

  const [viaStops, setViaStops] = useState<string[]>([]);
  const [newStopInput, setNewStopInput] = useState("");
  const [showAddStopModal, setShowAddStopModal] = useState(false);

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  /* ------------------------------ Filters -------------------------------- */
  const [selectedCabTypes, setSelectedCabTypes] = useState<string[]>([]);
  const [selectedModels, setSelectedModels] = useState<string[]>([]);
  const [selectedFuelTypes, setSelectedFuelTypes] = useState<string[]>([]);

  const [isCabTypeOpen, setIsCabTypeOpen] = useState(true);
  const [isModelOpen, setIsModelOpen] = useState(true);
  const [isFuelOpen, setIsFuelOpen] = useState(true);

  /* -------------------- Restore state from localStorage ------------------ */
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(FLEET_STORAGE_KEY);
      if (raw) {
        const saved: Partial<StoredFleetState> = JSON.parse(raw);
        const today = getTodayStr();

        const urlTripType = searchParams.get("type") || searchParams.get("tripType");
        const urlFrom = searchParams.get("from");
        const urlTo = searchParams.get("to");
        const urlPickupLat = searchParams.get("pickupLat");
        const urlPickupLng = searchParams.get("pickupLng");
        const urlDropLat = searchParams.get("dropLat");
        const urlDropLng = searchParams.get("dropLng");
        const urlPackage = searchParams.get("package");
        const urlPickupDate = searchParams.get("date") || searchParams.get("pickupDate");
        const urlDropDate = searchParams.get("dropDate") || searchParams.get("returnDate");
        const urlPickupTime = searchParams.get("time") || searchParams.get("pickupTime");
        const urlDropTime = searchParams.get("dropTime") || searchParams.get("returnTime");

        if (!urlTripType && saved.tripType) {
          setTripType(normalizeTripType(saved.tripType));
        }
        if (!urlFrom && saved.fromCity) {
          setFromCity(saved.fromCity);
          if (!urlPickupLat && !urlPickupLng && saved.pickupCoords) {
            setPickupCoords(saved.pickupCoords);
          }
        }
        if (!urlTo && saved.toCity) {
          setToCity(saved.toCity);
          if (!urlDropLat && !urlDropLng && saved.dropCoords) {
            setDropCoords(saved.dropCoords);
          }
        }
        if (!urlPackage && saved.hourlyPackage) {
          setHourlyPackage(saved.hourlyPackage);
        }

        let effectivePickupDate = urlPickupDate || today;
        if (!urlPickupDate && saved.pickupDateIso) {
          effectivePickupDate = saved.pickupDateIso >= today ? saved.pickupDateIso : today;
          setPickupDateIso(effectivePickupDate);
        }

        if (!urlDropDate && saved.dropDateIso) {
          const validDropDate =
            saved.dropDateIso >= effectivePickupDate ? saved.dropDateIso : effectivePickupDate;
          setDropDateIso(validDropDate);
        }

        if (!urlPickupTime && saved.pickupTime) {
          const validPickupTime = !isTimeInPastForToday(saved.pickupTime, effectivePickupDate)
            ? saved.pickupTime
            : getCurrentTimeStr();
          setPickupTime(validPickupTime);
        }

        if (!urlDropTime && saved.dropTime) {
          setDropTime(saved.dropTime);
        }

        if (Array.isArray(saved.viaStops)) {
          setViaStops(saved.viaStops);
        }
        if (Array.isArray(saved.selectedCabTypes)) {
          setSelectedCabTypes(saved.selectedCabTypes);
        }
        if (Array.isArray(saved.selectedModels)) {
          setSelectedModels(saved.selectedModels);
        }
        if (Array.isArray(saved.selectedFuelTypes)) {
          setSelectedFuelTypes(saved.selectedFuelTypes);
        }
      }
    } catch (err) {
      console.warn("Failed to restore fleet state from localStorage:", err);
    } finally {
      isStorageHydrated.current = true;
    }
  }, [searchParams]);

  /* --------------------- Persist state to localStorage ------------------- */
  useEffect(() => {
    if (!isStorageHydrated.current) return;
    try {
      const payload: StoredFleetState = {
        tripType,
        fromCity,
        toCity,
        pickupCoords,
        dropCoords,
        hourlyPackage,
        pickupDateIso,
        dropDateIso,
        pickupTime,
        dropTime,
        viaStops,
        selectedCabTypes,
        selectedModels,
        selectedFuelTypes,
      };
      window.localStorage.setItem(FLEET_STORAGE_KEY, JSON.stringify(payload));
    } catch (err) {
      console.warn("Failed to save fleet state to localStorage:", err);
    }
  }, [
    tripType,
    fromCity,
    toCity,
    pickupCoords,
    dropCoords,
    hourlyPackage,
    pickupDateIso,
    dropDateIso,
    pickupTime,
    dropTime,
    viaStops,
    selectedCabTypes,
    selectedModels,
    selectedFuelTypes,
  ]);

  const resolveState = (city: string) => {
    const lower = city.trim().toLowerCase();
    const byName = CITIES.find((c) => c.name.toLowerCase() === lower);
    if (byName) return byName.state;
    const byId = CITIES.find((c) => c.id.toLowerCase() === lower);
    if (byId) return byId.state;
    return "";
  };

  /* ------------------------------ Booking -------------------------------- */
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleItem | null>(null);
  const [navigatingReviewVehicle, setNavigatingReviewVehicle] = useState<VehicleItem | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isMyBookingsOpen, setIsMyBookingsOpen] = useState(false);

  /* ------------------------------- Refs ---------------------------------- */
  const searchStripRef = useRef<HTMLDivElement | null>(null);
  const resultsRef = useRef<HTMLDivElement | null>(null);
  const pickupDateRef = useRef<HTMLInputElement | null>(null);
  const pickupTimeRef = useRef<HTMLInputElement | null>(null);
  const dropDateRef = useRef<HTMLInputElement | null>(null);
  const dropTimeRef = useRef<HTMLInputElement | null>(null);

  const openPicker = (ref: React.RefObject<HTMLInputElement | null>) => {
    const el = ref.current;
    if (!el) return;
    try {
      if (typeof el.showPicker === "function") {
        el.showPicker();
      } else {
        el.focus();
        el.click();
      }
    } catch {
      el.focus();
    }
  };

  /* --------------------- Close popovers on outside click ----------------- */
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (
        searchStripRef.current?.contains(target) ||
        target.closest("[data-popover-shell]") ||
        target.closest(".fixed")
      ) {
        return;
      }
      setOpenDropdown(null);
      setShowAddStopModal(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  /* ------------------- Backend dynamic route & pricing ------------------- */
  const queryDist = searchParams.get("distance");
  const queryDur = searchParams.get("duration");

  const [backendRoute, setBackendRoute] = useState<{
    distance: number;
    durationMinutes: number;
  } | null>(() => {
    if (queryDist && parseFloat(queryDist) > 0) {
      return {
        distance: parseFloat(queryDist),
        durationMinutes: queryDur ? parseInt(queryDur, 10) : Math.round(parseFloat(queryDist) * 0.8),
      };
    }
    if (isHourly) {
      const kmsMatch = hourlyPackage.match(/(\d+)\s*kms/i);
      const hrsMatch = hourlyPackage.match(/(\d+)\s*hrs?/i);
      const kms = kmsMatch ? parseInt(kmsMatch[1], 10) : 40;
      const hrs = hrsMatch ? parseInt(hrsMatch[1], 10) : 4;
      return { distance: kms, durationMinutes: hrs * 60 };
    }
    return null;
  });

  const [backendPrices, setBackendPrices] = useState<
    Record<string, PricingCalculationResult>
  >({});
  const [isCalculatingPrices, setIsCalculatingPrices] = useState<boolean>(() =>
    Boolean(fromCity && (isHourly || toCity))
  );
  const [airportRules, setAirportRules] = useState<AirportRuleItem[]>([]);
  const [stateRules, setStateRules] = useState<any[]>([]);
  const [rentalRulesMap, setRentalRulesMap] = useState<Record<string, number>>({});
  const [rentalFareMap, setRentalFareMap] = useState<Record<string, number>>({});
  const [luggageCarrierFee, setLuggageCarrierFee] = useState<number | null>(null);
  const [hourlyPackagesList, setHourlyPackagesList] = useState<string[]>(HOURLY_PACKAGES);

  // Load live admin airport, outstation state rules, and city-specific rental advance amounts & packages
  useEffect(() => {
    router.prefetch("/fleet/review");
    let mounted = true;
    const loadRules = async () => {
      try {
        const [aRules, sRules, rentalPkgs, dynamicPkgs, addonsRes] = await Promise.all([
          api.getAirportRules(),
          api.getStateRules(),
          api.getRentalPackages(),
          api.getDynamicRentalPackages(fromCity, sourceState),
          api.getAddons().catch(() => null),
        ]);
        if (mounted && addonsRes?.roofCarrier && Number(addonsRes.roofCarrier) > 0) {
          setLuggageCarrierFee(Number(addonsRes.roofCarrier));
        }
        if (mounted && Array.isArray(aRules) && aRules.length > 0) {
          setAirportRules(aRules);
        }
        if (mounted && Array.isArray(sRules) && sRules.length > 0) {
          setStateRules(sRules);
        }
        if (mounted && Array.isArray(rentalPkgs) && rentalPkgs.length > 0) {
          const locationRules = api.filterRentalRulesByLocation(rentalPkgs, fromCity, sourceState);
          // Build a map: "Category|hours" -> advanceValue and baseFare for the selected city/state
          const advMap: Record<string, number> = {};
          const fareMap: Record<string, number> = {};
          for (const pkg of locationRules) {
            const cat = pkg.carCategory || "";
            const hrs = Number(pkg.packageHours || 8);
            const advance = Number(pkg.advanceValue ?? 500);
            const fare = Number(pkg.baseFare || 0);
            if (cat && hrs) {
              advMap[`${cat}|${hrs}`] = advance;
              if (fare > 0) fareMap[`${cat}|${hrs}`] = fare;
            }
          }
          setRentalRulesMap(advMap);
          setRentalFareMap(fareMap);
        }
        if (mounted && Array.isArray(dynamicPkgs) && dynamicPkgs.length > 0) {
          const labels = dynamicPkgs.map((p) => {
            const h = p.packageHours || parseInt(p.duration, 10);
            const km = p.includedKms || parseInt(p.km, 10);
            return `${h} hr${h > 1 ? "s" : ""} ${km} kms`;
          });
          setHourlyPackagesList(labels);
          setHourlyPackage((prev) => {
            if (labels.includes(prev)) return prev;
            const prevHrs = prev.match(/(\d+)\s*hr/i)?.[1];
            const prevKms = prev.match(/(\d+)\s*km/i)?.[1];
            if (prevHrs) {
              const matchedByHrs = labels.find((l) => {
                const lHrs = l.match(/(\d+)\s*hr/i)?.[1];
                const lKms = l.match(/(\d+)\s*km/i)?.[1];
                return lHrs === prevHrs && (!prevKms || !lKms || lKms === prevKms);
              }) || labels.find((l) => l.match(/(\d+)\s*hr/i)?.[1] === prevHrs);
              if (matchedByHrs) return matchedByHrs;
            }
            const preferred = labels.find((l) => l.startsWith("8 hr")) || labels[0];
            return preferred;
          });
        }
      } catch (e) {
        console.warn("Unable to load rules:", e);
      }
    };
    loadRules();

    const handleStorageChange = (e: StorageEvent) => {
      if (
        e.key === "broomboom_airport_pricing_updated" ||
        e.key === "broomboom_airport_fares" ||
        e.key === "broomboom_outstation_fares" ||
        e.key === "broomboom_rental_fares" ||
        e.key === "broomboom_cached_rental_packages" ||
        e.key === "broomboom_rental_packages_updated"
      ) {
        loadRules();
      }
    };
    const handleCustomRentalUpdate = () => loadRules();
    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("broomboom_rental_fares_updated", handleCustomRentalUpdate);
    return () => {
      mounted = false;
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("broomboom_rental_fares_updated", handleCustomRentalUpdate);
    };
  }, [fromCity, sourceState]);

  useEffect(() => {
    let cancelled = false;

    async function fetchBackendData() {
      if (!fromCity) return;
      if (!isHourly && !toCity) return;
      setIsCalculatingPrices(true);

      let currentDistance = 0;
      let currentDuration = 0;

      if (isHourly) {
        const kmsMatch = hourlyPackage.match(/(\d+)\s*kms/i);
        const hrsMatch = hourlyPackage.match(/(\d+)\s*hrs?/i);
        currentDistance = kmsMatch ? parseInt(kmsMatch[1], 10) : 40;
        currentDuration = (hrsMatch ? parseInt(hrsMatch[1], 10) : 4) * 60;
        if (!cancelled) {
          setBackendRoute({ distance: currentDistance, durationMinutes: currentDuration });
        }
      } else {
        try {
          const distRes = await api.calculateDistance({
            from: fromCity.trim(),
            to: toCity.trim(),
            source: fromCity.trim(),
            destination: toCity.trim(),
            pickupLat: pickupCoords?.lat,
            pickupLng: pickupCoords?.lng,
            dropLat: dropCoords?.lat,
            dropLng: dropCoords?.lng,
          });
          if (distRes && distRes.distance > 0) {
            currentDistance = distRes.distance;
            currentDuration = distRes.durationMinutes;
            if (!cancelled) {
              setBackendRoute({
                distance: currentDistance,
                durationMinutes: currentDuration,
              });
            }
          }
        } catch (err) {
          console.warn("Backend distance fetch error:", err);
        }

        if (currentDistance === 0) {
          const { POPULAR_ROUTES } = await import("@/data/cabsData");
          const route = POPULAR_ROUTES.find(
            (r) =>
              r.from.toLowerCase() === fromCity.trim().toLowerCase() &&
              r.to.toLowerCase() === toCity.trim().toLowerCase()
          );
          if (route) {
            const routeDistance = (route as unknown as { distance?: string }).distance;
            const match = routeDistance?.match(/(\d+\.?\d*)/);
            if (match) {
              currentDistance = parseFloat(match[1]);
              currentDuration = Math.round(currentDistance * 0.8);
              if (!cancelled) {
                setBackendRoute({
                  distance: currentDistance,
                  durationMinutes: currentDuration,
                });
              }
            }
          }
        }

        if (currentDistance === 0 && queryDist && parseFloat(queryDist) > 0) {
          const initialFrom = searchParams.get("from");
          const initialTo = searchParams.get("to");
          if (
            (!initialFrom || initialFrom.toLowerCase() === fromCity.toLowerCase()) &&
            (!initialTo || initialTo.toLowerCase() === toCity.toLowerCase())
          ) {
            currentDistance = parseFloat(queryDist);
            currentDuration = queryDur ? parseInt(queryDur, 10) : Math.round(currentDistance * 0.8);
            if (!cancelled) {
              setBackendRoute({
                distance: currentDistance,
                durationMinutes: currentDuration,
              });
            }
          }
        }
      }

      try {
        const tLower = tripType.toLowerCase();
        const isRound = tLower.includes("round");
        const isRental = tLower.includes("hourly") || tLower.includes("rental");
        const isAirport = tLower.includes("airport");
        const rideTypeParam: "Oneway" | "Roundtrip" | "Rental" | "Airport" =
          isRound ? "Roundtrip" : isRental ? "Rental" : isAirport ? "Airport" : "Oneway";

        let days = 1;
        if (isRound && pickupDateIso && dropDateIso) {
          const p = new Date(pickupDateIso);
          const d = new Date(dropDateIso);
          const diffDays = Math.ceil((d.getTime() - p.getTime()) / (1000 * 60 * 60 * 24));
          days = Math.max(1, diffDays || 1);
        }

        let pkgHours = 8;
        let pkgKms = 80;
        if (isRental && hourlyPackage) {
          const matchH = hourlyPackage.match(/(\d+)\s*hr/i);
          const matchK = hourlyPackage.match(/(\d+)\s*km/i);
          if (matchH) pkgHours = parseInt(matchH[1], 10);
          if (matchK) pkgKms = parseInt(matchK[1], 10);
        }

        const calcDistance = isRental
          ? pkgKms
          : isAirport
          ? (currentDistance > 0 ? currentDistance : undefined)
          : (isRound ? currentDistance * 2 : currentDistance);
        const cleanPickupTime = pickupTime ? pickupTime.trim() : "";
        const cleanDropTime = dropTime ? dropTime.replace(/^till\s+/i, "").trim() : "";
        const currentSourceState = resolveState(fromCity) || sourceState;

        const categories = [
          "Sedan",
          "SUV",
          "SUV+",
          "13 Seater Traveller",
          "17 Seater Traveller",
          "25 Seater Traveller",
          "24 Seater Traveller",
        ];

        const prices: Record<string, PricingCalculationResult> = {};

        await Promise.all(
          categories.map(async (cat) => {
            try {
              const res = await api.calculatePrice({
                rideType: rideTypeParam,
                sourceCity: fromCity.trim(),
                destinationCity: isHourly ? fromCity.trim() : toCity.trim(),
                category: cat,
                state: currentSourceState || undefined,
                pickupLat: pickupCoords?.lat,
                pickupLng: pickupCoords?.lng,
                dropLat: dropCoords?.lat,
                dropLng: dropCoords?.lng,
                distance: isRental ? pkgKms : (calcDistance && calcDistance > 0 ? calcDistance : undefined),
                oneWayDistance: currentDistance > 0 ? currentDistance : undefined,
                packageHours: isRental ? pkgHours : undefined,
                includedKms: isRental ? pkgKms : undefined,
                days: isRound ? days : 1,
                pickupDate: pickupDateIso,
                pickupTime: cleanPickupTime,
                returnDate: dropDateIso,
                returnTime: cleanDropTime,
              });
              if (res && res.fare > 0) {
                prices[cat] = res;
                if (currentDistance === 0 && res.distance > 0 && !cancelled) {
                  const resolvedOneWay = isRound ? Math.round((res.distance / 2) * 10) / 10 : res.distance;
                  currentDistance = resolvedOneWay;
                  currentDuration = res.durationMinutes || Math.round(resolvedOneWay * 0.8);
                  setBackendRoute({
                    distance: resolvedOneWay,
                    durationMinutes: currentDuration,
                  });
                }
              }
            } catch {}
          })
        );

        if (!cancelled) {
          if (Object.keys(prices).length > 0) {
            setBackendPrices(prices);
          }
          setIsCalculatingPrices(false);
        }
      } catch (err) {
        console.warn("Backend price calculation error:", err);
        if (!cancelled) setIsCalculatingPrices(false);
      }
    }

    fetchBackendData();
    return () => {
      cancelled = true;
    };
  }, [
    fromCity,
    toCity,
    tripType,
    pickupDateIso,
    dropDateIso,
    pickupTime,
    dropTime,
    pickupCoords,
    dropCoords,
    hourlyPackage,
    sourceState,
  ]);

  /* --------------------------- Route metadata ---------------------------- */
  const routeMeta = useMemo(() => {
    const isRound = tripType.toLowerCase().includes("round");

    const effectiveDistance = backendRoute?.distance || (queryDist ? parseFloat(queryDist) : 0);
    const effectiveDuration = backendRoute?.durationMinutes || (queryDur ? parseInt(queryDur, 10) : 0);

    if (effectiveDistance > 0) {
      const exactOneWay = parseFloat(effectiveDistance.toFixed(1));
      const kms = isRound ? parseFloat((effectiveDistance * 2).toFixed(1)) : exactOneWay;
      const hours = isRound
        ? Number(((effectiveDuration * 2) / 60).toFixed(1))
        : Number((effectiveDuration / 60).toFixed(1));
      return {
        kms,
        oneWayKms: exactOneWay,
        hours,
        durationMinutes: isRound ? effectiveDuration * 2 : effectiveDuration,
        hasDistance: true,
      };
    }

    return {
      kms: 0,
      oneWayKms: 0,
      hours: 0,
      durationMinutes: 0,
      hasDistance: false,
    };
  }, [tripType, backendRoute, queryDist, queryDur]);

  /* ----------------------------- Fleet data ------------------------------ */
  const allVehicles: VehicleItem[] = useMemo(() => {
    const isRental =
      tripType.toLowerCase().includes("hourly") ||
      tripType.toLowerCase().includes("rental");

    let currentPkgHours = 8;
    let currentPkgKms = 80;
    if (isRental && hourlyPackage) {
      const matchH = hourlyPackage.match(/(\d+)\s*hr/i);
      const matchK = hourlyPackage.match(/(\d+)\s*km/i);
      if (matchH) currentPkgHours = parseInt(matchH[1], 10);
      if (matchK) currentPkgKms = parseInt(matchK[1], 10);
    }

    const kms = isRental
      ? currentPkgKms
      : isAirport
      ? (backendRoute?.distance && backendRoute.distance > 0 ? parseFloat(backendRoute.distance.toFixed(1)) : (routeMeta.kms > 0 ? routeMeta.kms : 15))
      : (routeMeta.kms > 0 ? routeMeta.kms : 100);
    const roundTo10 = (n: number) => Math.round(n / 10) * 10;
    const calcTax = (discPrice: number) => Math.round((discPrice * 0.05) / 10) * 10;
    const displayIncludedKms = isRental
      ? currentPkgKms
      : isAirport
      ? (backendRoute?.distance && backendRoute.distance > 0 ? parseFloat(backendRoute.distance.toFixed(1)) : (routeMeta.kms > 0 ? routeMeta.kms : 15))
      : (routeMeta.kms > 0 ? routeMeta.kms : 0);

    const RENTAL_MATRIX: Record<string, Record<number, number>> = {
      Sedan: { 1: 1351, 5: 3551, 8: 4551, 10: 5051, 12: 6051 },
      SUV: { 1: 1551, 5: 4551, 8: 5551, 10: 7051, 12: 8051 },
      "SUV+": { 1: 1851, 5: 6051, 8: 7551, 10: 8051, 12: 9051 },
      "13 Seater Traveller": { 1: 3200, 5: 9051, 8: 10051, 10: 11051, 12: 12051 },
      "17 Seater Traveller": { 1: 3800, 5: 10051, 8: 11051, 10: 12051, 12: 13051 },
      "24 Seater Traveller": { 1: 4500, 5: 12051, 8: 13051, 10: 14051, 12: 15051 },
      "25 Seater Traveller": { 1: 4500, 5: 12051, 8: 13051, 10: 14051, 12: 15051 },
    };

    const getVehiclePricing = (
      categoryName: string,
      perKmFallback: number,
      defaultDiscount: number = 12
    ) => {
      const live =
        backendPrices[categoryName] ||
        (categoryName.includes("24")
          ? backendPrices["25 Seater Traveller"]
          : categoryName.includes("25")
          ? backendPrices["24 Seater Traveller"]
          : undefined);
      const isRoundTripCalc = tripType.toLowerCase().includes("round");
      const matchedStateRule = !isRental && !isAirport
        ? api.findMatchingStateRule(stateRules, {
            category: categoryName,
            rideType: isRoundTripCalc ? "Roundtrip" : "Oneway",
            city: fromCity,
            state: sourceState,
          })
        : null;

      if (live && live.fare > 0) {
        return {
          discountedPrice: live.fare,
          originalPrice: live.originalFare || Math.round((live.fare * 1.15) / 10) * 10,
          discountPercent: live.discountPercent || defaultDiscount,
          advance: live.advance,
          dueFare: live.dueFare,
          extraKmRate:
            matchedStateRule?.extraKmRate ??
            (live.details as any)?.extraKmRate ??
            (live.details as any)?.ratePerKm ??
            perKmFallback,
          extraHourRate:
            (matchedStateRule?.extraHourRate && matchedStateRule.extraHourRate > 0
              ? matchedStateRule.extraHourRate
              : undefined) ??
            matchedStateRule?.waitingChargePerHour ??
            matchedStateRule?.hourlyRate ??
            (live.details as any)?.extraHourRate ??
            (live.details as any)?.hourlyRate ??
            (live.details as any)?.waitingChargePerHour ??
            (isRental ? 200 : isAirport ? 150 : 120),
          waitingFreeMins:
            matchedStateRule?.waitingFreeMins ??
            (live.details as any)?.waitingFreeMins ??
            (live.details as any)?.waitingTime ??
            60,
          nightAllowance:
            matchedStateRule?.nightAllowance ??
            (live.details as any)?.nightAllowance,
          driverBata:
            matchedStateRule?.driverBata ??
            (live.details as any)?.driverBata,
        };
      }

      if (isRental) {
        const matrixFare =
          rentalFareMap[`${categoryName}|${currentPkgHours}`] ??
          RENTAL_MATRIX[categoryName]?.[currentPkgHours] ??
          4551;
        // Use admin-configured fixed advance amount; fall back to per-category default
        const RENTAL_ADVANCE_DEFAULTS: Record<string, number> = {
          Sedan: 500,
          SUV: 500,
          "SUV+": 500,
          "13 Seater Traveller": 1000,
          "17 Seater Traveller": 1000,
          "25 Seater Traveller": 1500,
          "24 Seater Traveller": 1500,
        };
        const adminAdvance =
          rentalRulesMap[`${categoryName}|${currentPkgHours}`] ??
          rentalRulesMap[`${categoryName}|8`] ??
          RENTAL_ADVANCE_DEFAULTS[categoryName] ??
          500;
        return {
          discountedPrice: matrixFare,
          originalPrice: Math.round((matrixFare * 1.15) / 10) * 10,
          discountPercent: defaultDiscount,
          advance: adminAdvance,
          dueFare: Math.max(0, matrixFare - adminAdvance),
          extraKmRate: categoryName.includes("Traveller") ? 40 : 20,
          extraHourRate: categoryName.includes("Traveller") ? 400 : 200,
          waitingFreeMins: 60,
        };
      }

      if (isAirport) {
        const localAirportRes = api.calculateAirportPriceLocally(airportRules, {
          category: categoryName,
          sourceCity: fromCity,
          destinationCity: toCity,
          state: sourceState,
          distance: kms,
          pickupTime,
        });
        if (localAirportRes && localAirportRes.fare > 0) {
          return {
            discountedPrice: localAirportRes.fare,
            originalPrice: localAirportRes.originalFare || Math.round((localAirportRes.fare * 1.15) / 10) * 10,
            discountPercent: localAirportRes.discountPercent || defaultDiscount,
            advance: localAirportRes.advance,
            dueFare: localAirportRes.dueFare,
            extraKmRate: (localAirportRes.details as any)?.extraKmRate || perKmFallback,
            extraHourRate: (localAirportRes.details as any)?.waitingChargePerHour || (localAirportRes.details as any)?.extraHourRate || 150,
            waitingFreeMins: (localAirportRes.details as any)?.waitingFreeMins ?? 60,
          };
        }

        const adminAirportDefaults: Record<string, { fare0to15: number; fare15to25: number; extraKmRate: number; advance: number; waitingChargePerHour: number }> = {
          Sedan: { fare0to15: 750, fare15to25: 1050, extraKmRate: 15, advance: 500, waitingChargePerHour: 150 },
          SUV: { fare0to15: 1050, fare15to25: 1450, extraKmRate: 20, advance: 500, waitingChargePerHour: 200 },
          "SUV+": { fare0to15: 1350, fare15to25: 1850, extraKmRate: 24, advance: 500, waitingChargePerHour: 250 },
          "13 Seater Traveller": { fare0to15: 750, fare15to25: 1050, extraKmRate: 35, advance: 1000, waitingChargePerHour: 350 },
          "17 Seater Traveller": { fare0to15: 750, fare15to25: 1050, extraKmRate: 40, advance: 1000, waitingChargePerHour: 400 },
          "24 Seater Traveller": { fare0to15: 750, fare15to25: 1050, extraKmRate: 45, advance: 1500, waitingChargePerHour: 500 },
        };
        const def = adminAirportDefaults[categoryName] || adminAirportDefaults["Sedan"];
        const d = kms > 0 ? kms : 15;
        let adminFare = def.fare0to15;
        if (d > 25) {
          adminFare = Math.round(d * def.extraKmRate);
        } else if (d > 15) {
          adminFare = def.fare15to25;
        }
        const adminOrig = Math.round((adminFare * 1.15) / 10) * 10;
        return {
          discountedPrice: adminFare,
          originalPrice: adminOrig,
          discountPercent: 12,
          advance: Math.min(adminFare, def.advance),
          dueFare: Math.max(0, adminFare - def.advance),
          extraKmRate: def.extraKmRate,
          extraHourRate: def.waitingChargePerHour,
          waitingFreeMins: 60,
        };
      }

      const perKmRate = matchedStateRule?.ratePerKm || (sourceState === "West Bengal" ? 10 : perKmFallback);
      const fallbackAdvancePct = isRoundTripCalc ? 0.25 : 0.2;
      const fallbackFare = Math.max(1200, roundTo10(kms * perKmRate));
      return {
        discountedPrice: fallbackFare,
        originalPrice: Math.round((fallbackFare * 1.15) / 10) * 10,
        discountPercent: defaultDiscount,
        advance: Math.round(fallbackFare * fallbackAdvancePct),
        dueFare: Math.round(fallbackFare * (1 - fallbackAdvancePct)),
        extraKmRate: matchedStateRule?.extraKmRate ?? perKmRate,
        extraHourRate:
          (matchedStateRule?.extraHourRate && matchedStateRule.extraHourRate > 0
            ? matchedStateRule.extraHourRate
            : undefined) ??
          matchedStateRule?.waitingChargePerHour ??
          matchedStateRule?.hourlyRate ??
          (isRoundTripCalc ? 120 : 150),
        waitingFreeMins: matchedStateRule?.waitingFreeMins ?? 60,
        nightAllowance: matchedStateRule?.nightAllowance,
        driverBata: matchedStateRule?.driverBata,
      };
    };

    const sedanPricing = getVehiclePricing("Sedan", 15, 14);
    const suvPricing = getVehiclePricing("SUV", 20, 12);
    const suvPlusPricing = getVehiclePricing("SUV+", 25, 14);
    const traveller13Pricing = getVehiclePricing("13 Seater Traveller", 40, 0);
    const traveller17Pricing = getVehiclePricing("17 Seater Traveller", 45, 0);
    const traveller24Pricing = getVehiclePricing("24 Seater Traveller", 50, 0);

    return [
      {
        id: "dzire-etios",
        name: "Dzire, Etios",
        modelType: "or similar",
        modelBadgeText: "5/5",
        category: "Sedan",
        modelName: "Dzire, Etios",
        fuelType: "Cng/diesel",
        fuelLabel: "CNG/Diesel",
        seats: 4,
        ac: true,
        includedKms: displayIncludedKms,
        discountPercent: sedanPricing.discountPercent,
        originalPrice: sedanPricing.originalPrice,
        discountedPrice: sedanPricing.discountedPrice,
        taxAndFee: calcTax(sedanPricing.discountedPrice),
        advanceAmount: sedanPricing.advance,
        dueAmount: sedanPricing.dueFare,
        extraKmRate: sedanPricing.extraKmRate,
        extraHourRate: sedanPricing.extraHourRate,
        waitingFreeMins: sedanPricing.waitingFreeMins,
        roofCarrierFee: 157,
        imageType: "sedan",
      },
      {
        id: "Ertiga, Xylo",
        name: "Ertiga, Xylo",
        modelType: "or similar",
        modelBadgeText: "NEW",
        category: "Suv",
        modelName: "Ertiga, Xylo",
        fuelType: "Cng/diesel",
        fuelLabel: "CNG/Diesel",
        seats: 6,
        ac: true,
        includedKms: displayIncludedKms,
        discountPercent: suvPricing.discountPercent,
        originalPrice: suvPricing.originalPrice,
        discountedPrice: suvPricing.discountedPrice,
        taxAndFee: calcTax(suvPricing.discountedPrice),
        advanceAmount: suvPricing.advance,
        dueAmount: suvPricing.dueFare,
        extraKmRate: suvPricing.extraKmRate,
        extraHourRate: suvPricing.extraHourRate,
        waitingFreeMins: suvPricing.waitingFreeMins,
        roofCarrierFee: 262,
        imageType: "suv",
      },
      {
        id: "Innova, Crysta",
        name: "Innova, Crysta",
        modelType: "or similar",
        modelBadgeText: "NEW",
        category: "Suv",
        modelName: "Innova, Crysta",
        fuelType: "Diesel",
        fuelLabel: "Diesel",
        seats: 7,
        ac: true,
        includedKms: displayIncludedKms,
        discountPercent: suvPlusPricing.discountPercent,
        originalPrice: suvPlusPricing.originalPrice,
        discountedPrice: suvPlusPricing.discountedPrice,
        taxAndFee: calcTax(suvPlusPricing.discountedPrice),
        advanceAmount: suvPlusPricing.advance,
        dueAmount: suvPlusPricing.dueFare,
        extraKmRate: suvPlusPricing.extraKmRate,
        extraHourRate: suvPlusPricing.extraHourRate,
        waitingFreeMins: suvPlusPricing.waitingFreeMins,
        roofCarrierFee: 262,
        imageType: "suv-plus",
      },
      {
        id: "13 Seater Tempo Traveller",
        name: "13 Seater Tempo Traveller",
        modelType: "or similar",
        modelBadgeText: "NEW",
        category: "Tempo",
        modelName: "13 Seater Tempo Traveller",
        fuelType: "Diesel",
        fuelLabel: "Diesel",
        seats: 13,
        ac: true,
        includedKms: displayIncludedKms,
        discountPercent: traveller13Pricing.discountPercent,
        originalPrice: traveller13Pricing.originalPrice,
        discountedPrice: traveller13Pricing.discountedPrice,
        taxAndFee: calcTax(traveller13Pricing.discountedPrice),
        advanceAmount: traveller13Pricing.advance,
        dueAmount: traveller13Pricing.dueFare,
        extraKmRate: traveller13Pricing.extraKmRate,
        extraHourRate: traveller13Pricing.extraHourRate,
        waitingFreeMins: traveller13Pricing.waitingFreeMins,
        imageType: "tempo",
      },
      {
        id: "17 Seater Tempo Traveller",
        name: "17 Seater Tempo Traveller",
        modelType: "or similar",
        modelBadgeText: "NEW",
        category: "Tempo",
        modelName: "17 Seater Tempo Traveller",
        fuelType: "Diesel",
        fuelLabel: "Diesel",
        seats: 17,
        ac: true,
        includedKms: displayIncludedKms,
        discountPercent: traveller17Pricing.discountPercent,
        originalPrice: traveller17Pricing.originalPrice,
        discountedPrice: traveller17Pricing.discountedPrice,
        taxAndFee: calcTax(traveller17Pricing.discountedPrice),
        advanceAmount: traveller17Pricing.advance,
        dueAmount: traveller17Pricing.dueFare,
        extraKmRate: traveller17Pricing.extraKmRate,
        extraHourRate: traveller17Pricing.extraHourRate,
        waitingFreeMins: traveller17Pricing.waitingFreeMins,
        imageType: "tempo",
      },
      {
        id: "24 Seater Tempo Traveller",
        name: "24 Seater Tempo Traveller",
        modelType: "or similar",
        modelBadgeText: "NEW",
        category: "Tempo",
        modelName: "24 Seater Tempo Traveller",
        fuelType: "Diesel",
        fuelLabel: "Diesel",
        seats: 24,
        ac: true,
        includedKms: displayIncludedKms,
        discountPercent: traveller24Pricing.discountPercent,
        originalPrice: traveller24Pricing.originalPrice,
        discountedPrice: traveller24Pricing.discountedPrice,
        taxAndFee: calcTax(traveller24Pricing.discountedPrice),
        advanceAmount: traveller24Pricing.advance,
        dueAmount: traveller24Pricing.dueFare,
        extraKmRate: traveller24Pricing.extraKmRate,
        extraHourRate: traveller24Pricing.extraHourRate,
        waitingFreeMins: traveller24Pricing.waitingFreeMins,
        imageType: "tempo",
      },
    ];
  }, [
    routeMeta,
    backendPrices,
    stateRules,
    airportRules,
    rentalRulesMap,
    rentalFareMap,
    tripType,
    hourlyPackage,
    sourceState,
    isAirport,
    fromCity,
    toCity,
    backendRoute,
    pickupTime,
  ]);

  /* ------------------------------ Filtering ------------------------------ */
  const filteredVehicles = useMemo(() => {
    return allVehicles.filter((v) => {
      if (selectedCabTypes.length > 0 && !selectedCabTypes.includes(v.category)) return false;
      if (selectedModels.length > 0 && !selectedModels.includes(v.modelName)) return false;
      if (
        selectedFuelTypes.length > 0 &&
        !selectedFuelTypes.some((f) => f.toLowerCase() === v.fuelType.toLowerCase())
      )
        return false;
      return true;
    });
  }, [allVehicles, selectedCabTypes, selectedModels, selectedFuelTypes]);

  /* --------------------------- Live filter counts ------------------------ */
  const filterCounts = useMemo(() => {
    const cab: Record<string, number> = {};
    const model: Record<string, number> = {};
    const fuel: Record<string, number> = {};
    for (const v of allVehicles) {
      cab[v.category] = (cab[v.category] ?? 0) + 1;
      model[v.modelName] = (model[v.modelName] ?? 0) + 1;
      fuel[v.fuelType] = (fuel[v.fuelType] ?? 0) + 1;
    }
    return { cab, model, fuel };
  }, [allVehicles]);

  const modelOptions = useMemo(
    () =>
      Array.from(
        new Set(
          allVehicles.filter((v) => v.modelType === "exact model").map((v) => v.modelName)
        )
      ),
    [allVehicles]
  );

  const activeFilters: ActiveFilterChip[] = useMemo(
    () => [
      ...selectedCabTypes.map((value) => ({ group: "cab" as const, value })),
      ...selectedModels.map((value) => ({ group: "model" as const, value })),
      ...selectedFuelTypes.map((value) => ({ group: "fuel" as const, value })),
    ],
    [selectedCabTypes, selectedModels, selectedFuelTypes]
  );

  /* ------------------------------- Actions ------------------------------- */
  const toggleFilter = (
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    value: string
  ) => {
    setList(list.includes(value) ? list.filter((i) => i !== value) : [...list, value]);
  };

  const clearAllFilters = () => {
    setSelectedCabTypes([]);
    setSelectedModels([]);
    setSelectedFuelTypes([]);
  };

  const removeFilterChip = (chip: ActiveFilterChip) => {
    if (chip.group === "cab") setSelectedCabTypes((l) => l.filter((v) => v !== chip.value));
    if (chip.group === "model") setSelectedModels((l) => l.filter((v) => v !== chip.value));
    if (chip.group === "fuel") setSelectedFuelTypes((l) => l.filter((v) => v !== chip.value));
  };

  const handleAddStop = (e: React.FormEvent) => {
    e.preventDefault();
    const value = newStopInput.trim();
    if (value && !viaStops.includes(value)) {
      setViaStops([...viaStops, value]);
      setNewStopInput("");
    }
  };

  const removeStop = (stopToRemove: string) => {
    setViaStops(viaStops.filter((s) => s !== stopToRemove));
  };

  const handleSearch = () => {
    if (!fromCity.trim()) {
      alert("Please select a pickup location.");
      setMobileSearchOpen(true);
      setOpenDropdown("from");
      return;
    }
    if (!isHourly && !toCity.trim()) {
      alert("Please select a drop location.");
      setMobileSearchOpen(true);
      setOpenDropdown("to");
      return;
    }

    setOpenDropdown(null);
    setShowAddStopModal(false);
    setMobileSearchOpen(false);

    const trimmedFrom = fromCity.trim();
    const trimmedTo = toCity.trim();
    const resolvedDistance = backendRoute?.distance || routeMeta.kms || undefined;
    const resolvedDuration =
      backendRoute?.durationMinutes || routeMeta.durationMinutes || undefined;

    const params = new URLSearchParams({
      tripType,
      from: trimmedFrom,
      pickupDate: pickupDateIso,
      pickupTime,
    });

    if (isHourly) {
      params.set("package", hourlyPackage);
    } else {
      params.set("to", trimmedTo);
      params.set("dropDate", dropDateIso);
      params.set("dropTime", dropTime);
    }

    if (isRoundTrip) {
      params.set("returnDate", dropDateIso);
      params.set("returnTime", dropTime);
    }

    if (resolvedDistance) {
      params.set("distance", resolvedDistance.toString());
      if (resolvedDuration) {
        params.set("duration", resolvedDuration.toString());
      }
    }
    if (pickupCoords) {
      params.set("pickupLat", pickupCoords.lat.toString());
      params.set("pickupLng", pickupCoords.lng.toString());
    }
    if (dropCoords) {
      params.set("dropLat", dropCoords.lat.toString());
      params.set("dropLng", dropCoords.lng.toString());
    }

    router.replace(`/fleet?${params.toString()}`, { scroll: false });

    api
      .createBookingLead({
        serviceType: tripType,
        tripType,
        fromCity: trimmedFrom,
        toCity: isHourly ? undefined : trimmedTo,
        pickupAddress: trimmedFrom,
        dropAddress: isHourly ? undefined : trimmedTo,
        pickupDate: pickupDateIso,
        pickupTime,
        returnDate: isRoundTrip ? dropDateIso : undefined,
        returnTime: isRoundTrip ? dropTime : undefined,
        dropTime: isHourly ? undefined : dropTime,
        hourlyPackage: isHourly ? hourlyPackage : undefined,
        airportMode: isAirport ? "airport" : undefined,
        distanceKm: resolvedDistance,
        durationMinutes: resolvedDuration,
        source: "Fleet Search",
        rawSearchParams: {
          tripType,
          fromCity: trimmedFrom,
          toCity: isHourly ? "" : trimmedTo,
          sourceState: resolveState(trimmedFrom) || sourceState,
          pickupDateIso,
          pickupTime,
          dropDateIso,
          dropTime,
          hourlyPackage,
          viaStops,
          backendRoute,
          pickupCoords,
          dropCoords,
          startingFare: filteredVehicles[0]?.discountedPrice,
        },
      })
      .catch((err) => {
        console.warn("Fleet search booking lead failed:", err);
      });

    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSelectCabClick = (vehicle: VehicleItem) => {
    if (!hasPickupAndDrop) {
      alert("Please select both pickup and drop locations to view exact prices and book your cab.");
      setMobileSearchOpen(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
      setOpenDropdown(fromCity ? "to" : "from");
      return;
    }
    setSelectedVehicle(vehicle);
    const carImageSrc =
      vehicle.imageType === "sedan"
        ? "/cars/sedan-dzire.png"
        : vehicle.imageType === "suv"
        ? "/cars/suv-ertiga.png"
        : vehicle.imageType === "suv-plus"
        ? "/cars/suv-plus-innova-crysta.png"
        : "/cars/tempo-traveller.png";

    const params = new URLSearchParams({
      cabId: vehicle.id,
      cabName: vehicle.name,
      cabCategory: vehicle.category,
      cabFuel: vehicle.fuelLabel,
      cabSeats: vehicle.seats.toString(),
      carImage: carImageSrc,
      tripType,
      from: fromCity,
      to: isHourly ? "" : toCity,
      pickupDate: pickupDateIso,
      pickupDateDisplay: formatDisplayDate(pickupDateIso),
      dropDate: dropDateIso,
      dropDateDisplay: formatDisplayDate(dropDateIso),
      pickupTime,
      dropTime,
      baseFare: vehicle.discountedPrice.toString(),
      discountedPrice: vehicle.discountedPrice.toString(),
      originalPrice: vehicle.originalPrice.toString(),
      savings: Math.max(0, vehicle.originalPrice - vehicle.discountedPrice).toString(),
      includedKms: vehicle.includedKms.toString(),
      imageType: vehicle.imageType,
      modelType: vehicle.modelType,
      modelBadgeText: vehicle.modelBadgeText || "",
      extraKmRate: (vehicle.extraKmRate || 15).toString(),
      extraHourRate: (vehicle.extraHourRate || 150).toString(),
      waitingTime: (vehicle.waitingFreeMins ?? 60).toString(),
      ...(vehicle.nightAllowance ? { nightAllowance: vehicle.nightAllowance.toString() } : {}),
      ...(vehicle.driverBata ? { driverBata: vehicle.driverBata.toString() } : {}),
      distance: (routeMeta.kms || "").toString(),
      oneWayDistance: (routeMeta.oneWayKms || "").toString(),
      duration: (routeMeta.durationMinutes || "").toString(),
    });
    if (pickupCoords?.lat != null) params.set("pickupLat", pickupCoords.lat.toString());
    if (pickupCoords?.lng != null) params.set("pickupLng", pickupCoords.lng.toString());
    if (dropCoords?.lat != null) params.set("dropLat", dropCoords.lat.toString());
    if (dropCoords?.lng != null) params.set("dropLng", dropCoords.lng.toString());
    if (isHourly) params.set("package", hourlyPackage);
    if (searchParams.get("petFriendly") === "true") params.set("petFriendly", "true");
    if (vehicle.advanceAmount) params.set("advance", vehicle.advanceAmount.toString());
    if (vehicle.dueAmount) params.set("dueFare", vehicle.dueAmount.toString());
    params.set("ratesSynced", "1");

    setNavigatingReviewVehicle(vehicle);
    router.push(`/fleet/review?${params.toString()}`);
  };

  /* ------------------------- Vehicle illustrations ----------------------- */
  const CAR_IMAGES: Record<VehicleItem["imageType"], { src: string; alt: string }> = {
    sedan: {
      src: "/cars/sedan-dzire.png",
      alt: "Sedan — Dzire / Etios",
    },
    suv: {
      src: "/cars/suv-ertiga.png",
      alt: "SUV — Toyota Innova / Ertiga",
    },
    "suv-plus": {
      src: "/cars/suv-plus-innova-crysta.png",
      alt: "SUV+ — Innova Crysta",
    },
    tempo: {
      src: "/cars/tempo-traveller.png",
      alt: "Tempo Traveller",
    },
  };

  const renderVehicleIllustration = (type: VehicleItem["imageType"]) => {
    const img = CAR_IMAGES[type] ?? CAR_IMAGES["sedan"];
    return (
      <img
        src={img.src}
        alt={img.alt}
        className="w-full h-14 sm:h-20 object-contain mix-blend-multiply group-hover:scale-[1.03] transition-transform duration-200"
        loading="lazy"
      />
    );
  };

  /* --------------------------- Modal adapters ---------------------------- */
  const mappedCabForModal = selectedVehicle
    ? {
        id: selectedVehicle.id,
        name: selectedVehicle.name,
        category:
          selectedVehicle.category === "Suv"
            ? ("SUV" as const)
            : selectedVehicle.category === "Tempo"
            ? ("Tempo" as const)
            : selectedVehicle.category,
        image:
          selectedVehicle.category === "Sedan"
            ? "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=600&q=80"
            : selectedVehicle.category === "Suv"
            ? "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80"
            : selectedVehicle.category === "Tempo"
            ? "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=600&q=80"
            : "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80",
        models: `${selectedVehicle.modelType} ${selectedVehicle.name}`,
        seats: selectedVehicle.seats,
        bags: selectedVehicle.seats > 6 ? 6 : 3,
        ac: selectedVehicle.ac,
        rating: 4.9,
        totalRatings: 1840,
        basePrice: selectedVehicle.originalPrice,
        discountedPrice: selectedVehicle.discountedPrice,
        perKmRate: 15.0,
        fuelType:
          selectedVehicle.fuelType === "Diesel" ? ("Diesel" as const) : ("CNG" as const),
        cancellationFreeHours: 6,
        features: [
          "Clean Sanitized Cab",
          "Police Verified Chauffeur",
          "AC Included",
          "Zero Surge Guarantee",
        ],
        tollIncluded: true,
        extraKmRate: 15.0,
      }
    : null;

  const currentModalSearchParams: SearchParams = {
    tripType: (tripType.toLowerCase().includes("round")
      ? "outstation-round"
      : "outstation-oneway") as any,
    fromCity,
    toCity: isHourly ? "" : toCity,
    pickupDate: formatDisplayDate(pickupDateIso),
    pickupTime,
    returnDate: formatDisplayDate(dropDateIso),
    returnTime: dropTime,
    dropTime,
    hourlyPackage: hourlyPackage,
    airportMode: "to-airport",
    flightNumber: "",
  };

  const BookingModalWithProps = BookingModal as unknown as React.ComponentType<{
    cab: typeof mappedCabForModal;
    searchParams: SearchParams;
    isOpen: boolean;
    onClose: () => void;
    appliedPromo: string;
  }>;

  /* ======================================================================== */
  /*                                  RENDER                                  */
  /* ======================================================================== */

  return (
    <main className="min-h-screen flex flex-col bg-[#f2f5f8] text-slate-800 font-sans selection:bg-amber-400 selection:text-slate-950">
      {/* 1. NAVBAR */}
      <Navbar
        onMyBookingsClick={() => setIsMyBookingsOpen(true)}
        activeService="cabs"
        onSelectService={() => {}}
      />

      {/* ================================================================== */}
      {/* 2. SEARCH STRIP (Collapsible dropdown on mobile, full on desktop)  */}
      {/* ================================================================== */}
      <section className="relative bg-white text-slate-800 border-b border-slate-200">
        <div className="relative max-w-[1200px] mx-auto px-3 sm:px-6 py-1.5">
          <div
            ref={searchStripRef}
            className="rounded-2xl lg:rounded-xl bg-slate-50 border border-slate-200 shadow-sm p-2 sm:p-1.5 w-full"
          >
            {/* Mobile-only dropdown trigger bar */}
            <button
              type="button"
              onClick={() => setMobileSearchOpen((v) => !v)}
              aria-expanded={mobileSearchOpen}
              aria-label="Toggle search details"
              className="flex md:hidden w-full items-center justify-between gap-2 px-1.5 py-1 text-left cursor-pointer"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Search className="w-4 h-4 text-slate-500 shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900 truncate">
                    {hasPickupAndDrop
                      ? isHourly
                        ? `${fromCity} • ${hourlyPackage}`
                        : `${fromCity} → ${toCity}`
                      : "Search Cabs & Route"}
                  </div>
                  <div className="text-[11px] font-medium text-slate-500 truncate">
                    {tripType} • {formatDisplayDate(pickupDateIso)} • {pickupTime}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                  {mobileSearchOpen ? "Hide" : "Edit"}
                </span>
                {mobileSearchOpen ? (
                  <ChevronUp className="w-4 h-4 text-slate-400 hover:text-amber-500 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400 hover:text-amber-500 shrink-0" />
                )}
              </div>
            </button>

            {/* Search fields: collapsible on mobile, always visible on md+ */}
            <div
              className={`${
                mobileSearchOpen
                  ? "grid grid-cols-2 gap-1.5 mt-2 pt-2 border-t border-slate-200/80"
                  : "hidden"
              } md:grid md:grid-cols-4 md:gap-1.5 md:mt-0 md:pt-0 md:border-t-0 lg:flex lg:flex-nowrap items-center w-full lg:gap-0`}
            >
              {/* 1. TRIP TYPE */}
              <div className="col-span-2 md:col-span-2 lg:flex-1 min-w-0 lg:min-w-[145px] bg-white lg:bg-transparent border border-slate-200 lg:border-0 lg:border-r border-slate-200 px-3.5 py-2 cursor-pointer group rounded-xl lg:rounded-lg hover:bg-white transition-colors relative">
                <FieldLabel>TRIP TYPE</FieldLabel>
                <div className="relative flex items-center justify-between gap-1 font-bold text-slate-900 text-xs sm:text-[13px] mt-0.5 group-hover:text-amber-600 transition">
                  <span className="truncate">{tripType}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-amber-500 shrink-0 pointer-events-none" />
                  <select
                    value={tripType}
                    onChange={(e) => setTripType(e.target.value)}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full bg-white text-slate-900"
                    aria-label="Trip type"
                  >
                    {TRIP_TYPES.map((t) => (
                      <option key={t} value={t} className="bg-white text-slate-900 font-medium py-1">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 2. FROM / PICKUP LOCATION */}
              <div
                onClick={() => setOpenDropdown((prev) => (prev === "from" ? null : "from"))}
                className="col-span-1 lg:flex-1 min-w-0 lg:min-w-[110px] bg-white lg:bg-transparent border border-slate-200 lg:border-0 lg:border-r border-slate-200 px-3 sm:px-3.5 py-2 rounded-xl lg:rounded-lg hover:bg-white transition-colors relative cursor-pointer"
              >
                <FieldLabel>{isHourly ? "PICKUP LOCATION" : "FROM"}</FieldLabel>
                <div className="flex items-center justify-between font-bold text-slate-900 text-xs sm:text-[13px] mt-0.5 group-hover:text-amber-600 transition truncate">
                  <span className="truncate">{fromCity || "Pickup Location"}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-amber-500 shrink-0 ml-1" />
                </div>
                {openDropdown === "from" && (
                  <CitySearchPopover
                    title={isHourly ? "Select Pickup Location" : "Select Pickup Location"}
                    placeholder="Search city, town, landmark across India..."
                    selected={fromCity}
                    align="left"
                    onSelect={(name, _st, coords) => {
                      setFromCity(name);
                      if (coords) setPickupCoords(coords);
                      else setPickupCoords(null);
                    }}
                    onClose={() => setOpenDropdown(null)}
                  />
                )}
              </div>

              {/* 3. TO (city) OR PACKAGE (hourly) */}
              {!isHourly ? (
                <div
                  onClick={() => setOpenDropdown((prev) => (prev === "to" ? null : "to"))}
                  className="col-span-1 lg:flex-1 min-w-0 lg:min-w-[110px] bg-white lg:bg-transparent border border-slate-200 lg:border-0 lg:border-r border-slate-200 px-3 sm:px-3.5 py-2 rounded-xl lg:rounded-lg hover:bg-white transition-colors relative cursor-pointer"
                >
                  <FieldLabel>TO</FieldLabel>
                  <div className="flex items-center justify-between font-bold text-slate-900 text-xs sm:text-[13px] mt-0.5 group-hover:text-amber-600 transition truncate">
                    <span className="truncate">{toCity || "Select City"}</span>
                    <ChevronDown className="w-3.5 h-3.5 text-amber-500 shrink-0 ml-1" />
                  </div>
                  {openDropdown === "to" && (
                    <CitySearchPopover
                      title="Select Destination Location"
                      placeholder="Search destination city, town or place..."
                      selected={toCity}
                      align="left"
                      onSelect={(name, _st, coords) => {
                        setToCity(name);
                        if (coords) setDropCoords(coords);
                        else setDropCoords(null);
                      }}
                      onClose={() => setOpenDropdown(null)}
                    />
                  )}
                </div>
              ) : (
                <div className="col-span-1 lg:flex-1 min-w-0 lg:min-w-[140px] bg-white lg:bg-transparent border border-slate-200 lg:border-0 lg:border-r border-slate-200 px-3 sm:px-3.5 py-2 rounded-xl lg:rounded-lg hover:bg-white transition-colors relative">
                  <FieldLabel>PACKAGE</FieldLabel>
                  <div className="relative flex items-center justify-between gap-1 font-bold text-slate-900 text-xs sm:text-[13px] mt-0.5 group-hover:text-amber-600 transition">
                    <span className="truncate">{hourlyPackage}</span>
                    <ChevronDown className="w-3.5 h-3.5 text-amber-500 shrink-0 pointer-events-none" />
                    <select
                      value={hourlyPackage}
                      onChange={(e) => setHourlyPackage(e.target.value)}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                      aria-label="Hourly package"
                    >
                      {(hourlyPackagesList.includes(hourlyPackage)
                        ? hourlyPackagesList
                        : [hourlyPackage, ...hourlyPackagesList]
                      ).map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* 4. ADD STOPS */}
              <div className="col-span-2 md:col-span-4 lg:col-span-1 lg:shrink-0 px-3 py-1.5 lg:py-2 lg:border-r border-slate-200 flex items-center justify-center relative self-center">
                <span className="absolute -top-1 left-2.5 px-1.5 py-px rounded-full bg-pink-600 text-white text-[8px] font-black uppercase shadow-sm z-10">
                  new
                </span>
                <button
                  type="button"
                  onClick={() => setShowAddStopModal((v) => !v)}
                  className="px-2.5 py-1 rounded-full border border-amber-300 bg-amber-50 text-amber-700 font-bold text-[10px] hover:bg-amber-100 flex items-center gap-1 transition active:scale-95 whitespace-nowrap"
                >
                  <Plus className="w-2.5 h-2.5 stroke-[2.5]" />
                  <span>{viaStops.length > 0 ? `${viaStops.length} Stop${viaStops.length > 1 ? "s" : ""}` : "ADD STOPS"}</span>
                </button>

                {showAddStopModal && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 mt-2 w-64 bg-white text-slate-900 rounded-xl shadow-2xl ring-1 ring-slate-200/80 z-50 p-3.5 text-xs animate-in fade-in duration-150">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                      <span className="font-bold text-slate-900">Add Via Stops</span>
                      <button
                        type="button"
                        onClick={() => setShowAddStopModal(false)}
                        className="text-slate-400 hover:text-slate-600"
                        aria-label="Close"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <form onSubmit={handleAddStop} className="flex gap-1.5 mt-2.5">
                      <input
                        type="text"
                        value={newStopInput}
                        onChange={(e) => setNewStopInput(e.target.value)}
                        placeholder="e.g. Surat, Lonavala"
                        className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
                      />
                      <button
                        type="submit"
                        className="px-2.5 py-1.5 rounded-lg bg-amber-400 text-slate-950 font-bold text-xs hover:bg-amber-300 active:scale-95 transition"
                      >
                        Add
                      </button>
                    </form>

                    {viaStops.length > 0 && (
                      <div className="mt-2.5 space-y-1">
                        {viaStops.map((stop) => (
                          <div
                            key={stop}
                            className="flex items-center justify-between px-2 py-1 rounded bg-amber-50 border border-amber-200 text-slate-800 text-[11px]"
                          >
                            <span className="font-bold">{stop}</span>
                            <button
                              type="button"
                              onClick={() => removeStop(stop)}
                              className="text-red-500 hover:text-red-700"
                              aria-label={`Remove ${stop}`}
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* 5. PICK-UP DATE */}
              <div
                onClick={() => openPicker(pickupDateRef)}
                className="col-span-1 lg:flex-1 min-w-0 lg:min-w-[125px] bg-white lg:bg-transparent border border-slate-200 lg:border-0 lg:border-r border-slate-200 px-3 sm:px-3.5 py-2 cursor-pointer group rounded-xl lg:rounded-lg hover:bg-white transition-colors relative"
              >
                <FieldLabel>PICK-UP DATE</FieldLabel>
                <div className="font-bold text-slate-900 text-xs sm:text-[13px] mt-0.5 group-hover:text-amber-600 transition truncate">
                  <span>{formatDisplayDate(pickupDateIso)}</span>
                </div>
                <input
                  ref={pickupDateRef}
                  type="date"
                  min={getTodayStr()}
                  value={pickupDateIso}
                  onChange={(e) => {
                    if (e.target.value) {
                      setPickupDateIso(e.target.value);
                      if (e.target.value === getTodayStr() && isTimeInPastForToday(pickupTime, e.target.value)) {
                        setPickupTime(getCurrentTimeStr());
                      }
                      if (dropDateIso < e.target.value) setDropDateIso(e.target.value);
                    }
                  }}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  aria-label="Pick-up date"
                />
              </div>

              {/* 6. PICK-UP TIME */}
              <div
                onClick={() => openPicker(pickupTimeRef)}
                className="col-span-1 lg:flex-1 min-w-0 lg:min-w-[120px] bg-white lg:bg-transparent border border-slate-200 lg:border-0 lg:border-r border-slate-200 px-3 sm:px-3.5 py-2 cursor-pointer group rounded-xl lg:rounded-lg hover:bg-white transition-colors relative"
              >
                <FieldLabel icon={<Clock className="w-2.5 h-2.5 text-amber-500" />}>
                  PICK-UP TIME
                </FieldLabel>
                <div className="flex items-center justify-between gap-1 font-bold text-slate-900 text-xs sm:text-[13px] mt-0.5 group-hover:text-amber-600 transition">
                  <span className="truncate">{pickupTime}</span>
                  <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0 opacity-80 group-hover:opacity-100" />
                </div>
                <input
                  ref={pickupTimeRef}
                  type="time"
                  min={pickupDateIso === getTodayStr() ? getCurrentTime24() : undefined}
                  value={format24Hour(pickupTime)}
                  onChange={(e) => {
                    if (e.target.value) {
                      if (pickupDateIso === getTodayStr() && e.target.value < getCurrentTime24()) {
                        setPickupTime(getCurrentTimeStr());
                      } else {
                        setPickupTime(format12Hour(e.target.value));
                      }
                    }
                  }}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  aria-label="Pick-up time timer"
                />
              </div>

              {/* 7 & 8. RETURN DATE / RETURN TIME — only for round-trip */}
              {isRoundTrip && (
                <>
                  <div
                    onClick={() => openPicker(dropDateRef)}
                    className="col-span-1 lg:flex-1 min-w-0 lg:min-w-[125px] bg-white lg:bg-transparent border border-slate-200 lg:border-0 lg:border-r border-slate-200 px-3 sm:px-3.5 py-2 cursor-pointer group rounded-xl lg:rounded-lg hover:bg-white transition-colors relative"
                  >
                    <FieldLabel>RETURN DATE</FieldLabel>
                    <div className="font-bold text-slate-900 text-xs sm:text-[13px] mt-0.5 group-hover:text-amber-600 transition truncate">
                      <span>{formatDisplayDate(dropDateIso)}</span>
                    </div>
                    <input
                      ref={dropDateRef}
                      type="date"
                      value={dropDateIso}
                      min={pickupDateIso || getTodayStr()}
                      onChange={(e) => {
                        if (e.target.value && e.target.value >= (pickupDateIso || getTodayStr())) {
                          setDropDateIso(e.target.value);
                        }
                      }}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                      aria-label="Return date"
                    />
                  </div>

                  <div
                    onClick={() => openPicker(dropTimeRef)}
                    className="col-span-1 lg:flex-1 min-w-0 lg:min-w-[130px] bg-white lg:bg-transparent border border-slate-200 lg:border-0 px-3 sm:px-3.5 py-2 cursor-pointer group rounded-xl lg:rounded-lg hover:bg-white transition-colors relative pr-2"
                  >
                    <FieldLabel icon={<Clock className="w-2.5 h-2.5 text-amber-500" />}>
                      RETURN TIME
                    </FieldLabel>
                    <div className="flex items-center justify-between gap-1 font-bold text-slate-700 text-xs sm:text-[13px] mt-0.5 group-hover:text-amber-600 transition">
                      <span className="truncate">{dropTime}</span>
                      <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0 opacity-80 group-hover:opacity-100" />
                    </div>
                    <input
                      ref={dropTimeRef}
                      type="time"
                      value={format24Hour(dropTime)}
                      onChange={(e) => {
                        if (e.target.value) setDropTime(`till ${format12Hour(e.target.value)}`);
                      }}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                      aria-label="Return time timer"
                    />
                  </div>
                </>
              )}

              {/* 9. SEARCH */}
              <div className="col-span-2 md:col-span-4 lg:col-span-1 lg:shrink-0 w-full lg:w-auto mt-1 lg:mt-0">
                <button
                  type="button"
                  onClick={handleSearch}
                  className="w-full lg:w-auto lg:ml-2 py-3 px-7 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs uppercase tracking-wider shadow-md shadow-amber-400/20 transition active:scale-95 border border-amber-300 flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <span>SEARCH</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[3]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 3. BODY                                                             */}
      {/* ================================================================== */}
      <div
        ref={resultsRef}
        className="max-w-[1200px] w-full mx-auto px-3 sm:px-6 pt-1 pb-20 sm:pb-8 flex flex-col md:flex-row items-start gap-3 sm:gap-4"
      >
        {/* ----------------------------- FILTERS (Desktop/Laptop only) ------- */}
        <aside className="hidden md:block w-full md:w-[250px] md:sticky md:top-4 bg-white rounded-xl border border-slate-200/90 shadow-sm p-3.5 sm:p-4 shrink-0 text-slate-800 self-start">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-slate-500" />
              <h2 className="text-base font-bold text-slate-900">Filters</h2>
              {activeFilters.length > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black leading-none">
                  {activeFilters.length}
                </span>
              )}
            </div>
            {activeFilters.length > 0 && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-[10px] font-bold text-slate-400 uppercase tracking-wider hover:text-slate-800"
              >
                CLEAR ALL
              </button>
            )}
          </div>

          <div className="block">
            <FilterSection
              title="Cab Type"
              open={isCabTypeOpen}
              onToggle={() => setIsCabTypeOpen((v) => !v)}
              hasSelection={selectedCabTypes.length > 0}
              onClear={() => setSelectedCabTypes([])}
            >
              {CAB_TYPE_OPTIONS.map((label) => (
                <FilterRow
                  key={label}
                  label={label}
                  count={filterCounts.cab[label] ?? 0}
                  checked={selectedCabTypes.includes(label)}
                  onChange={() => toggleFilter(selectedCabTypes, setSelectedCabTypes, label)}
                />
              ))}
            </FilterSection>

            <FilterSection
              title="Cab Model"
              open={isModelOpen}
              onToggle={() => setIsModelOpen((v) => !v)}
              hasSelection={selectedModels.length > 0}
              onClear={() => setSelectedModels([])}
            >
              {modelOptions.map((label) => (
                <FilterRow
                  key={label}
                  label={label}
                  count={filterCounts.model[label] ?? 0}
                  checked={selectedModels.includes(label)}
                  onChange={() => toggleFilter(selectedModels, setSelectedModels, label)}
                />
              ))}
            </FilterSection>

            <FilterSection
              title="Fuel Type"
              open={isFuelOpen}
              onToggle={() => setIsFuelOpen((v) => !v)}
              hasSelection={selectedFuelTypes.length > 0}
              onClear={() => setSelectedFuelTypes([])}
            >
              {FUEL_TYPE_OPTIONS.map((label) => (
                <FilterRow
                  key={label}
                  label={label}
                  count={filterCounts.fuel[label] ?? 0}
                  checked={selectedFuelTypes.includes(label)}
                  onChange={() => toggleFilter(selectedFuelTypes, setSelectedFuelTypes, label)}
                />
              ))}
            </FilterSection>
          </div>
        </aside>

        {/* ----------------------------- RESULTS ---------------------------- */}
        <div className="flex-1 w-full min-w-0 space-y-3">
          {/* LIMITED TIME OFFER BANNER */}
          <OfferCountdownBanner />

          <div className="relative overflow-hidden rounded-xl bg-amber-50/50 border border-amber-200/60 text-slate-800 px-3 sm:px-6 py-2.5 shadow-sm">
            <div className="pointer-events-none absolute -right-10 -top-12 w-44 h-44 rounded-full bg-amber-400/10 blur-2xl" />
            <div className="relative flex items-center justify-between gap-3 sm:gap-4">
              <div className="grid grid-cols-3 w-full max-w-2xl text-center text-[9px] sm:text-xs font-bold divide-x divide-amber-200/50">
                <div className="flex items-center justify-center gap-1.5 sm:gap-2 px-1">
                  <span className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 rounded-full bg-amber-100 ring-1 ring-amber-200 flex items-center justify-center text-amber-600">
                    <Shield className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  </span>
                  <span className="leading-tight text-slate-700">Trusted Drivers</span>
                </div>
                <div className="flex items-center justify-center gap-1.5 sm:gap-2 px-1">
                  <span className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 rounded-full bg-amber-100 ring-1 ring-amber-200 flex items-center justify-center text-amber-600">
                    <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 stroke-[3]" />
                  </span>
                  <span className="leading-tight text-slate-700">Clean Cabs</span>
                </div>
                <div className="flex items-center justify-center gap-1.5 sm:gap-2 px-1">
                  <span className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 rounded-full bg-amber-100 ring-1 ring-amber-200 flex items-center justify-center text-amber-600">
                    <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  </span>
                  <span className="leading-tight text-slate-700">On-Time Pickup</span>
                </div>
              </div>
              <Info className="hidden sm:block w-4 h-4 text-amber-500/80 shrink-0" />
            </div>
          </div>

          {/* Route summary + active filter chips */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-2 flex-wrap">
              {hasPickupAndDrop ? (
                <>
                  <p className="text-xs text-slate-800 font-bold flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span>
                      {isHourly
                        ? `${fromCity} • ${hourlyPackage}`
                        : `${fromCity} → ${toCity}`}
                    </span>
                  </p>
                  <span className="text-slate-300">•</span>
                  <p className="text-xs text-slate-600 font-medium">
                    {routeMeta.hasDistance ? (
                      <>
                        <strong className="text-slate-900 font-extrabold">{routeMeta.kms.toLocaleString("en-IN", { maximumFractionDigits: 1 })} km</strong>{" "}
                        {isHourly ? "package distance" : "road distance"}
                        {isRoundTrip ? " (Round-Trip)" : !isHourly ? " (One-Way)" : ""}
                      </>
                    ) : (
                      <span>Rates as per included kilometers</span>
                    )}
                  </p>
                  {isCalculatingPrices && (
                    <span className="inline-flex items-center gap-1 text-[11px] text-amber-700 font-semibold bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                      <RefreshCw className="w-2.5 h-2.5 animate-spin" />
                      Calculating live route &amp; fares...
                    </span>
                  )}
                </>
              ) : (
                <p className="text-xs text-amber-900 font-bold flex items-center gap-2 bg-amber-100/80 border border-amber-300 px-3.5 py-1.5 rounded-full shadow-2xs">
                  <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>Please enter pickup &amp; drop locations above to view live fares and book</span>
                </p>
              )}
            </div>

            {viaStops.length > 0 && (
              <div className="text-[11px] text-amber-800 font-bold bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                Via: {viaStops.join(" → ")}
              </div>
            )}
          </div>

          {activeFilters.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {activeFilters.map((chip) => (
                <button
                  key={`${chip.group}-${chip.value}`}
                  type="button"
                  onClick={() => removeFilterChip(chip)}
                  className="inline-flex items-center gap-1 pl-2.5 pr-1.5 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-bold text-slate-700 hover:border-amber-300 hover:text-amber-700 transition"
                >
                  <span>{chip.value}</span>
                  <X className="w-3 h-3" />
                </button>
              ))}
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-[11px] font-bold text-amber-600 hover:underline px-1"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Vehicle cards / empty state */}
          <div className="space-y-3">
            {filteredVehicles.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-200/90 p-10 text-center">
                <div className="w-12 h-12 mx-auto rounded-full bg-amber-50 ring-1 ring-amber-200 flex items-center justify-center text-amber-500">
                  <Info className="w-6 h-6" />
                </div>
                <p className="mt-3 text-sm font-black text-slate-900">No cabs match your filters</p>
                <p className="text-xs text-slate-500 mt-1">
                  Remove a filter to see more available cabs.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-4 px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs uppercase tracking-wider border border-amber-300 transition active:scale-95"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              filteredVehicles.map((cab) => {
                const savings = Math.max(0, cab.originalPrice - cab.discountedPrice);
                const discountPct =
                  cab.originalPrice > cab.discountedPrice
                    ? Math.round(((cab.originalPrice - cab.discountedPrice) / cab.originalPrice) * 100)
                    : 0;
                const taxesAndCharges =
                  Math.round(cab.discountedPrice * 0.05) + Math.round(cab.discountedPrice * 0.03);
                const isRecommended = cab.category === "Sedan";
                const canSelectCard = hasPickupAndDrop && !isCalculatingPrices;
                const hasTopBadge =
                  isRecommended || (hasPickupAndDrop && !isCalculatingPrices && savings > 0);
                const luggageCount =
                  cab.category === "Tempo"
                    ? Math.max(8, Math.round(cab.seats * 0.6))
                    : cab.seats >= 7
                    ? 4
                    : cab.seats >= 6
                    ? 3
                    : 2;

                return (
                  <article
                    key={cab.id}
                    onClick={canSelectCard ? () => handleSelectCabClick(cab) : undefined}
                    onKeyDown={
                      canSelectCard
                        ? (e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              handleSelectCabClick(cab);
                            }
                          }
                        : undefined
                    }
                    role={canSelectCard ? "button" : undefined}
                    tabIndex={canSelectCard ? 0 : undefined}
                    className={`relative group bg-white rounded-xl border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_8px_20px_-12px_rgba(15,23,42,0.25)] hover:border-amber-300 transition-all duration-200 overflow-hidden ${
                      canSelectCard ? "cursor-pointer active:scale-[0.995]" : ""
                    }`}
                  >
                    {/* Top-left RECOMMENDED ribbon (always shown on Sedan) */}
                    {isRecommended && (
                      <span className="absolute top-0 left-0 z-10 px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-br-xl bg-amber-400 text-slate-950 text-[9px] sm:text-[10px] font-black uppercase tracking-wider leading-none shadow-xs">
                        RECOMMENDED
                      </span>
                    )}

                    {/* Top-right Save + % OFF combined badge */}
                    {hasPickupAndDrop && !isCalculatingPrices && savings > 0 && (
                      <div className="absolute top-0 right-0 z-10 flex items-center rounded-bl-xl overflow-hidden shadow-xs leading-none">
                        <span className="px-2 sm:px-3 py-1 bg-emerald-700 text-white text-[9px] sm:text-[11px] font-extrabold tracking-wide whitespace-nowrap">
                          Save {inr(savings)}
                        </span>
                        {discountPct > 0 && (
                          <span className="px-1.5 sm:px-2.5 py-1 bg-amber-300 text-slate-950 text-[9px] sm:text-[11px] font-black tracking-wide whitespace-nowrap">
                            {discountPct}% OFF
                          </span>
                        )}
                      </div>
                    )}

                    {/* Card body: 2-row flex ensures Fuel pill, AC specs, and SELECT CAB always share one horizontal line */}
                    <div
                      className={`px-2.5 sm:px-4 flex flex-col gap-1.5 sm:gap-2 ${
                        hasTopBadge ? "pt-6 pb-2.5 sm:pt-7 sm:pb-3.5" : "py-2.5 sm:py-3.5"
                      }`}
                    >
                      {/* TOP ROW: Clean Car Image + Title/Rating/KMs + Pricing */}
                      <div className="flex flex-row items-start gap-2 sm:gap-5">
                        {/* Left Car Image */}
                        <div className="w-[84px] sm:w-[138px] shrink-0 self-end flex items-center justify-center">
                          {renderVehicleIllustration(cab.imageType)}
                        </div>

                        {/* Middle Info + Right Price */}
                        <div className="flex-1 min-w-0 flex items-start justify-between gap-1.5 sm:gap-4">
                          <div className="flex-1 min-w-0">
                            <h3 className="text-[15px] sm:text-lg font-extrabold text-slate-950 leading-tight tracking-tight truncate">
                              {cab.name}
                            </h3>

                            <div className="flex items-center gap-1.5 sm:gap-2 mt-1 flex-wrap">
                              <span className="text-xs sm:text-sm text-slate-500 font-medium leading-none">
                                {cab.modelType}
                              </span>
                              {cab.modelBadgeText && (
                                <span className="inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded-md bg-sky-50 text-slate-900 text-[10px] sm:text-xs font-bold leading-none">
                                  <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-amber-400 text-amber-400 shrink-0" />
                                  {cab.modelBadgeText}
                                </span>
                              )}
                            </div>

                            {hasPickupAndDrop ? (
                              <>
                                <div className="flex items-center gap-1.5 text-[11px] sm:text-sm text-slate-900 font-medium mt-2">
                                  <Route className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-800 shrink-0" />
                                  <span className="truncate">
                                    {cab.includedKms.toLocaleString("en-IN", { maximumFractionDigits: 1 })} kms Included
                                  </span>
                                </div>

                                {((isRoundTrip || isHourly) && cab.extraHourRate) ||
                                (cab.nightAllowance && cab.nightAllowance > 0) ||
                                (cab.driverBata && cab.driverBata > 0) ? (
                                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] text-slate-500 font-semibold mt-1">
                                    {(isRoundTrip || isHourly) && cab.extraHourRate ? (
                                      <span>₹{cab.extraHourRate}/hr</span>
                                    ) : null}
                                    {cab.nightAllowance && cab.nightAllowance > 0 ? (
                                      <span>Night: ₹{cab.nightAllowance}</span>
                                    ) : null}
                                    {cab.driverBata && cab.driverBata > 0 ? (
                                      <span>Bata: ₹{cab.driverBata}</span>
                                    ) : null}
                                  </div>
                                ) : null}
                              </>
                            ) : (
                              <div className="text-[10px] sm:text-[11px] text-slate-400 font-medium mt-2 leading-snug">
                                Select route to view kms &amp; fare
                              </div>
                            )}
                          </div>

                          {/* Top-Right Price Stack */}
                          <div className="flex flex-col items-end shrink-0 text-right pt-0.5 sm:pt-0 lg:pl-4">
                            {hasPickupAndDrop ? (
                              isCalculatingPrices ? (
                                <div className="flex flex-col items-end gap-1.5">
                                  <div className="h-3 w-12 sm:w-16 rounded bg-slate-200 animate-pulse" />
                                  <div className="h-6 sm:h-8 w-20 sm:w-28 rounded-lg bg-slate-200 animate-pulse" />
                                </div>
                              ) : (
                                <>
                                  <div className="flex items-center justify-end mb-0.5">
                                    <span className="text-xs sm:text-sm font-semibold text-slate-400 line-through decoration-red-500 decoration-[1.5px]">
                                      {inr(cab.originalPrice)}
                                    </span>
                                  </div>

                                  <div className="text-lg sm:text-[32px] font-black text-slate-950 leading-none tracking-tight">
                                    {inr(cab.discountedPrice)}
                                  </div>

                                  <div className="text-[8.5px] sm:text-[11px] font-medium text-slate-500 mt-1 leading-tight sm:whitespace-nowrap">
                                    + {inr(taxesAndCharges)} (Taxes &amp; Charges)
                                  </div>
                                </>
                              )
                            ) : (
                              <span className="hidden sm:inline-block text-[11px] font-bold text-amber-800 bg-amber-50 px-2.5 py-1.5 rounded-lg border border-amber-200 text-right">
                                Add pickup &amp; drop to view price
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* BOTTOM ROW: Fuel Pill + Seats/Luggage/AC + SELECT CAB on exact same line */}
                      <div className="flex flex-row items-center gap-2 sm:gap-5 flex-nowrap">
                        {/* Fuel Pill aligned directly under car image */}
                        <div className="w-[84px] sm:w-[138px] shrink-0 flex items-center justify-center">
                          <span className="inline-flex items-center justify-center px-2.5 sm:px-3.5 py-1 rounded-full bg-amber-100 text-slate-950 text-[9.5px] sm:text-[11px] font-bold tracking-tight whitespace-nowrap max-w-full truncate leading-none">
                            {cab.fuelLabel.replace("/", " / ")}
                          </span>
                        </div>

                        {/* Specs (including AC) & SELECT CAB locked on the same horizontal line */}
                        <div className="flex-1 min-w-0 flex items-center justify-between gap-1.5 sm:gap-4 flex-nowrap">
                          <div className="flex items-center gap-1.5 sm:gap-2.5 text-[10.5px] sm:text-[11px] text-slate-600 font-medium whitespace-nowrap shrink-0">
                            <span className="inline-flex items-center gap-1">
                              <Users className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-400 shrink-0" />
                              {cab.seats}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Luggage className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-400 shrink-0" />
                              {luggageCount}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Snowflake className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-400 shrink-0" />
                              {cab.ac ? "AC" : "Non-AC"}
                            </span>
                          </div>

                          {hasPickupAndDrop ? (
                            isCalculatingPrices ? (
                              <div className="w-24 sm:w-44 py-1.5 sm:py-2.5 px-2 sm:px-4 rounded-lg bg-slate-100 border border-slate-200 text-slate-600 font-bold text-[10px] sm:text-xs flex items-center justify-center gap-1 whitespace-nowrap shrink-0">
                                <Loader2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 animate-spin text-amber-500" />
                                <span className="hidden sm:inline">Calculating fare...</span>
                                <span className="sm:hidden">Wait...</span>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleSelectCabClick(cab);
                                }}
                                className="px-2.5 py-1.5 sm:w-44 sm:py-2.5 sm:px-6 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-[10px] sm:text-xs uppercase tracking-wider transition active:scale-95 shadow-sm sm:shadow-md shadow-amber-400/20 border border-amber-300 text-center cursor-pointer whitespace-nowrap shrink-0"
                              >
                                SELECT CAB
                              </button>
                            )
                          ) : (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setMobileSearchOpen(true);
                                window.scrollTo({ top: 0, behavior: "smooth" });
                                setOpenDropdown(fromCity ? "to" : "from");
                              }}
                              className="px-2.5 py-1.5 sm:w-44 sm:py-2.5 sm:px-4 rounded-lg bg-slate-900 hover:bg-slate-800 text-amber-400 font-black text-[10px] sm:text-xs uppercase tracking-wider transition shadow-sm text-center cursor-pointer whitespace-nowrap shrink-0"
                            >
                              SELECT ROUTE
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {hasPickupAndDrop && luggageCarrierFee !== null && luggageCarrierFee > 0 && (
                      <div className="bg-[#fff6d6] border-t border-amber-100/90 px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs text-slate-900 flex items-center gap-2 font-medium">
                        <Luggage className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500 shrink-0" />
                        <span>Cab with Luggage Carrier @ {inr(luggageCarrierFee)}</span>
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* ================================================================== */}
      {/* 5. MODALS                                                          */}
      {/* ================================================================== */}
      <BookingModalWithProps
        cab={mappedCabForModal}
        searchParams={currentModalSearchParams}
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        appliedPromo="BROOMDELIGHT"
      />

      <MyBookingsDrawer
        isOpen={isMyBookingsOpen}
        onClose={() => setIsMyBookingsOpen(false)}
      />

      {/* Animated Route Transition Loader (Fleet -> Review Booking) */}
      {navigatingReviewVehicle && (
        <RouteTransitionLoader
          mode="fleet-to-review"
          from={fromCity}
          to={toCity}
          cabName={navigatingReviewVehicle.name}
        />
      )}

      {/* Back-button Quick Contact Modal */}
      <HomeBackExitModal />
    </main>
  );
};

/* -------------------------------------------------------------------------- */
/*                        SUSPENSE BOUNDARY WRAPPER                           */
/* -------------------------------------------------------------------------- */

const FleetPageFallback: React.FC = () => (
  <RouteTransitionLoader
    mode="search-to-fleet"
  />
);

export const FleetClientPage: React.FC = () => (
  <Suspense fallback={<FleetPageFallback />}>
    <FleetPageContent />
  </Suspense>
);