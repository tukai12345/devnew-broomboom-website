"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  Shield,
  Check,
  Clock,
  MapPin,
  Calendar,
  Sparkles,
  Phone,
  Mail,
  User as UserIcon,
  CheckCircle2,
  XCircle,
  X,
  Car,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Plus,
  Minus,
  Gauge,
  UserCheck,
  Plane,
  Fuel,
  Receipt,
  Ticket,
  Timer,
  Moon,
  Percent,
  Info,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { MyBookingsDrawer } from "@/components/MyBookingsDrawer";
import { api } from "@/services/api";
import { triggerCashfreePayment } from "@/utils/cashfree";
import { getStoredUser } from "@/utils/auth";
import { CITIES } from "@/data/cabsData";

export const ReviewClientPage: React.FC = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  /* -------------------------- Query Parameters -------------------------- */
  const cabName = searchParams.get("cabName") || "Dzire, Etios";
  const modelType = searchParams.get("modelType") || "or similar";
  const modelBadgeText = searchParams.get("modelBadgeText") || "5/5";
  const cabCategory = (searchParams.get("cabCategory") || "Sedan").toUpperCase();
  const cabFuel = searchParams.get("cabFuel") || "CNG/Diesel";
  const cabSeats = searchParams.get("cabSeats") || "4";
  const tripType = searchParams.get("tripType") || "Outstation Round-Trip";
  const fromCity = searchParams.get("from") || "";
  const toCity = searchParams.get("to") || "";
  const pickupDate = searchParams.get("pickupDate") || (() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; })();
  const dropDate = searchParams.get("dropDate") || (() => { const d = new Date(); d.setDate(d.getDate()+1); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; })();
  const formatFullDate = (isoStr: string, fallbackDisplay: string): string => {
    if (isoStr) {
      const d = new Date(`${isoStr}T00:00:00`);
      if (!Number.isNaN(d.getTime())) {
        const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        const months = [
          "Jan", "Feb", "Mar", "Apr", "May", "Jun",
          "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
        ];
        return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
      }
    }
    return fallbackDisplay.replace(/\.\.\.$/, "");
  };
  const pickupDateDisplay = formatFullDate(pickupDate, searchParams.get("pickupDateDisplay") || pickupDate);
  const dropDateDisplay = formatFullDate(dropDate, searchParams.get("dropDateDisplay") || dropDate);

  const pickupTime = (() => {
    const raw = searchParams.get("pickupTime") || searchParams.get("time");
    const d = new Date();
    const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const getCurrentTimeStr = () => {
      const now = new Date();
      const currentMinutes = now.getMinutes();
      const roundedMinutes = Math.ceil(currentMinutes / 15) * 15;
      now.setMinutes(roundedMinutes, 0, 0);
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const h12 = hours % 12 === 0 ? 12 : hours % 12;
      const ampm = hours < 12 ? "AM" : "PM";
      return `${String(h12).padStart(2, "0")}:${String(minutes).padStart(2, "0")} ${ampm}`;
    };

    if (raw) {
      if (pickupDate === today) {
        const cleaned = raw.replace(/^till\s+/i, "").trim();
        const match = cleaned.match(/(\d+):(\d+)\s*(AM|PM)?/i);
        if (match) {
          let h = parseInt(match[1], 10);
          const m = parseInt(match[2], 10);
          const ampm = (match[3] || "AM").toUpperCase();
          if (ampm === "PM" && h < 12) h += 12;
          if (ampm === "AM" && h === 12) h = 0;
          const targetMinutes = h * 60 + m;
          const currentMinutes = d.getHours() * 60 + d.getMinutes();
          if (targetMinutes >= currentMinutes) {
            return raw;
          }
        }
      } else if (pickupDate > today) {
        return raw;
      }
    }
    return getCurrentTimeStr();
  })();
  const dropTime = searchParams.get("dropTime") || "till 09:45 PM";
  const baseFareParam = parseInt(
    searchParams.get("baseFare") || searchParams.get("discountedPrice") || "0",
    10
  );
  const originalPriceParam = parseInt(searchParams.get("originalPrice") || "0", 10);
  const savingsParam = parseInt(searchParams.get("savings") || "0", 10);
  const exactSavings =
    savingsParam > 0
      ? savingsParam
      : originalPriceParam > baseFareParam
      ? originalPriceParam - baseFareParam
      : 0;
  const discountPercent = parseFloat(searchParams.get("discountPercent") || "0");
  const advanceParam = parseInt(searchParams.get("advance") || "0", 10);
  const dueFareParam = parseInt(searchParams.get("dueFare") || "0", 10);
  const distanceParam = parseFloat(searchParams.get("distance") || "0");
  const durationParam = searchParams.get("duration") || "";
  const oneWayDistanceParam = parseFloat(searchParams.get("oneWayDistance") || "0");
  const includedKmsParam = parseInt(searchParams.get("includedKms") || "0", 10);
  const imageType = searchParams.get("imageType") || "sedan";
  const carImageParam = searchParams.get("carImage");
  const extraKmRate = searchParams.get("extraKmRate") || "15";
  const extraHourRate = searchParams.get("extraHourRate") || "150";
  const waitingTimeParam = searchParams.get("waitingTime") || "60";
  const nightAllowanceParam = searchParams.get("nightAllowance") || "250";

  // Exact car image selection based on passed carImage, imageType, or vehicle details
  const selectedCarImage =
    carImageParam ||
    (imageType === "suv-plus"
      ? "/cars/suv-plus-innova-crysta.png"
      : imageType === "suv"
      ? "/cars/suv-ertiga.png"
      : imageType === "minibus" || imageType === "tempo"
      ? "/cars/tempo-traveller.png"
      : cabName.toLowerCase().includes("crysta") || cabName.toLowerCase().includes("innova")
      ? "/cars/suv-plus-innova-crysta.png"
      : cabName.toLowerCase().includes("ertiga") || cabCategory.toLowerCase().includes("suv")
      ? "/cars/suv-ertiga.png"
      : cabCategory.toLowerCase().includes("tempo") || cabCategory.toLowerCase().includes("traveller") || cabCategory.toLowerCase().includes("minibus")
      ? "/cars/tempo-traveller.png"
      : "/cars/sedan-dzire.png");
  const hourlyPackage = searchParams.get("package") || "";
  const flightNumber = searchParams.get("flightNumber") || "";
  const pickupLatParam = searchParams.get("pickupLat") || "";
  const pickupLngParam = searchParams.get("pickupLng") || "";
  const dropLatParam = searchParams.get("dropLat") || "";
  const dropLngParam = searchParams.get("dropLng") || "";

  const tLower = tripType.toLowerCase();
  const isRound = tLower.includes("round");
  const isRental = tLower.includes("hourly") || tLower.includes("rental");
  const isAirport = tLower.includes("airport");
  const isOneWay = !isRound && !isRental && !isAirport;

  const defaultAirportFare = cabCategory.toLowerCase().includes("suv+")
    ? 1350
    : cabCategory.toLowerCase().includes("suv")
    ? 1050
    : 750;

  const [liveBaseFare, setLiveBaseFare] = useState<number>(
    baseFareParam > 0 ? baseFareParam : (isAirport ? defaultAirportFare : 2499)
  );
  const [liveAdvance, setLiveAdvance] = useState<number>(
    advanceParam > 0 ? advanceParam : (isAirport ? 500 : 0)
  );
  const [liveDueFare, setLiveDueFare] = useState<number>(
    dueFareParam > 0 ? dueFareParam : (isAirport ? Math.max(0, (baseFareParam || defaultAirportFare) - 500) : 0)
  );
  const [liveKms, setLiveKms] = useState<number>(
    includedKmsParam > 0 ? includedKmsParam : (isAirport ? 15 : 150)
  );
  const [liveExtraKmRate, setLiveExtraKmRate] = useState<string>(extraKmRate);
  const [liveExtraHourRate, setLiveExtraHourRate] = useState<string>(extraHourRate);
  const [liveWaitingTime, setLiveWaitingTime] = useState<string>(waitingTimeParam);
  const [liveNightAllowance, setLiveNightAllowance] = useState<string>(nightAllowanceParam);
  const [liveNightWindow, setLiveNightWindow] = useState<string>("11:00 PM - 6:00 AM");
  const [backendInclusions, setBackendInclusions] = useState<string[]>([]);
  const [backendExclusions, setBackendExclusions] = useState<string[]>([]);
  const [incTab, setIncTab] = useState<"all" | "inclusions" | "exclusions">("all");

  useEffect(() => {
    const syncMobileIncTab = () => {
      if (window.innerWidth < 640) {
        setIncTab((prev) => (prev === "all" ? "inclusions" : prev));
      }
    };
    syncMobileIncTab();
    window.addEventListener("resize", syncMobileIncTab);
    return () => window.removeEventListener("resize", syncMobileIncTab);
  }, []);

  useEffect(() => {
    const isStaleAirportFallback = isAirport && (baseFareParam === 1200 || baseFareParam === 2499 || baseFareParam === 500);
    const hasValidBaseFare = baseFareParam > 0 && !isStaleAirportFallback;
    if (hasValidBaseFare) {
      setLiveBaseFare(baseFareParam);
      if (advanceParam > 0) setLiveAdvance(advanceParam);
      if (dueFareParam > 0) setLiveDueFare(dueFareParam);
      if (includedKmsParam > 0) setLiveKms(includedKmsParam);
    }

    async function syncExclusionRatesFromAdmin() {
      try {
        const sourceState = CITIES.find(
          (c) =>
            c.name.toLowerCase() === fromCity.trim().toLowerCase() ||
            c.id.toLowerCase() === fromCity.trim().toLowerCase()
        )?.state;

        const formatHour12 = (h: number) => {
          const hr = ((Math.round(h) % 24) + 24) % 24;
          const suffix = hr >= 12 ? "PM" : "AM";
          const h12 = hr % 12 === 0 ? 12 : hr % 12;
          return `${h12}:00 ${suffix}`;
        };

        const applyMatchedStateRule = (matchedRule: any) => {
          if (!matchedRule) return;
          if (matchedRule.extraKmRate !== undefined && matchedRule.extraKmRate !== null) {
            setLiveExtraKmRate(String(matchedRule.extraKmRate));
          }
          const resolvedHourRate =
            (matchedRule.extraHourRate && Number(matchedRule.extraHourRate) > 0
              ? matchedRule.extraHourRate
              : undefined) ??
            matchedRule.waitingChargePerHour ??
            matchedRule.hourlyRate;
          if (resolvedHourRate !== undefined && resolvedHourRate !== null) {
            setLiveExtraHourRate(String(resolvedHourRate));
          }
          if (matchedRule.waitingFreeMins !== undefined && matchedRule.waitingFreeMins !== null) {
            setLiveWaitingTime(String(matchedRule.waitingFreeMins));
          }
          if (matchedRule.nightAllowance !== undefined && matchedRule.nightAllowance !== null) {
            setLiveNightAllowance(String(matchedRule.nightAllowance));
          }
          if (
            matchedRule.nightStartHour !== undefined &&
            matchedRule.nightStartHour !== null &&
            matchedRule.nightEndHour !== undefined &&
            matchedRule.nightEndHour !== null
          ) {
            setLiveNightWindow(
              `${formatHour12(Number(matchedRule.nightStartHour))} - ${formatHour12(Number(matchedRule.nightEndHour))}`
            );
          }
        };

        const ratesAlreadySynced = searchParams.get("ratesSynced") === "1";

        if (!isAirport && !isRental) {
          if (ratesAlreadySynced && typeof window !== "undefined") {
            const cachedRaw = localStorage.getItem("broomboom_state_rules_cache");
            if (cachedRaw) {
              const cachedRules = JSON.parse(cachedRaw);
              const cachedMatch = api.findMatchingStateRule(cachedRules, {
                category: cabCategory || "Sedan",
                rideType: isRound ? "Roundtrip" : "Oneway",
                city: fromCity,
                state: sourceState,
              });
              if (cachedMatch) {
                applyMatchedStateRule(cachedMatch);
                return;
              }
            }
          }
          const sRules = await api.getStateRules();
          const matchedRule = api.findMatchingStateRule(sRules, {
            category: cabCategory || "Sedan",
            rideType: isRound ? "Roundtrip" : "Oneway",
            city: fromCity,
            state: sourceState,
          });
          applyMatchedStateRule(matchedRule);
        } else if (isAirport) {
          if (ratesAlreadySynced) return;
          const aRules = await api.getAirportRules();
          const localRes = api.calculateAirportPriceLocally(aRules, {
            category: cabCategory || "Sedan",
            sourceCity: fromCity,
            destinationCity: toCity,
            state: sourceState,
            distance: distanceParam > 0 ? distanceParam : 15,
            pickupTime,
          });
          const dAny = localRes?.details as any;
          if (dAny?.extraKmRate) setLiveExtraKmRate(String(dAny.extraKmRate));
          if (dAny?.extraHourRate || dAny?.waitingChargePerHour) {
            setLiveExtraHourRate(String(dAny.extraHourRate || dAny.waitingChargePerHour));
          }
          if (dAny?.waitingFreeMins !== undefined && dAny?.waitingFreeMins !== null) {
            setLiveWaitingTime(String(dAny.waitingFreeMins));
          }
          if (dAny?.nightAllowance !== undefined && dAny?.nightAllowance !== null) {
            setLiveNightAllowance(String(dAny.nightAllowance));
          }
        }
      } catch {}
    }

    syncExclusionRatesFromAdmin();
    if (hasValidBaseFare) return;

    async function fetchLiveFare() {
      try {
        const rideTypeParam: "Oneway" | "Roundtrip" | "Rental" | "Airport" =
          isRound ? "Roundtrip" : isRental ? "Rental" : isAirport ? "Airport" : "Oneway";

        const sourceState = CITIES.find(
          (c) =>
            c.name.toLowerCase() === fromCity.trim().toLowerCase() ||
            c.id.toLowerCase() === fromCity.trim().toLowerCase()
        )?.state;

        const effectiveTotalDist = distanceParam > 0 ? distanceParam : (isAirport ? 15 : undefined);
        const effectiveOneWayDist = oneWayDistanceParam > 0
          ? oneWayDistanceParam
          : (distanceParam > 0 ? (isRound ? Math.round(distanceParam / 2) : distanceParam) : undefined);

        const res = await api.calculatePrice({
          rideType: rideTypeParam,
          sourceCity: fromCity,
          destinationCity: toCity,
          category: cabCategory || "Sedan",
          state: sourceState,
          distance: effectiveTotalDist,
          oneWayDistance: effectiveOneWayDist,
          pickupDate,
          pickupTime,
          returnDate: dropDate,
          returnTime: dropTime,
        });

        if (res && res.fare > 0) {
          setLiveBaseFare(res.fare);
          setLiveAdvance(res.advance || (isAirport ? 500 : Math.round(res.fare * 0.2)));
          setLiveDueFare(res.dueFare || Math.max(0, res.fare - (res.advance || 500)));
          if (res.distance > 0) {
            setLiveKms(Math.round(res.distance));
          } else if (isAirport) {
            setLiveKms(15);
          }
          const dAny = res.details as any;
          if (dAny?.extraKmRate || dAny?.ratePerKm) {
            setLiveExtraKmRate(String(dAny.extraKmRate || dAny.ratePerKm));
          }
          if (dAny?.extraHourRate || dAny?.waitingChargePerHour || dAny?.hourlyRate) {
            setLiveExtraHourRate(String(dAny.extraHourRate || dAny.waitingChargePerHour || dAny.hourlyRate));
          }
          if (dAny?.waitingFreeMins !== undefined && dAny?.waitingFreeMins !== null) {
            setLiveWaitingTime(String(dAny.waitingFreeMins));
          } else if (dAny?.waitingTime !== undefined && dAny?.waitingTime !== null) {
            setLiveWaitingTime(String(dAny.waitingTime));
          }
          if (dAny?.nightAllowance !== undefined && dAny?.nightAllowance !== null) {
            setLiveNightAllowance(String(dAny.nightAllowance));
          }
          if (Array.isArray(dAny?.inclusions) && dAny.inclusions.length > 0) {
            setBackendInclusions(dAny.inclusions);
          }
          if (Array.isArray(dAny?.exclusions) && dAny.exclusions.length > 0) {
            setBackendExclusions(dAny.exclusions);
          }
        }
      } catch (e) {
        console.warn("Review page backend fare calculation error:", e);
      }
    }

    fetchLiveFare();
  }, [baseFareParam, advanceParam, dueFareParam, includedKmsParam, tripType, fromCity, toCity, cabCategory, distanceParam, oneWayDistanceParam, pickupDate, pickupTime, dropDate, dropTime, isAirport, isRound, isRental]);

  const baseFare = liveBaseFare;
  const includedKms = liveKms;

  /* ---------------------- Inclusions & Exclusions Data ---------------------- */
  const inclusionsList = useMemo(() => {
    if (backendInclusions.length > 0) {
      return backendInclusions.map((item) => {
        const itemLower = item.toLowerCase();
        if (itemLower.includes("kilometer") || itemLower.includes("km") || itemLower.includes("transfer charges")) {
          return {
            title: `${includedKms.toLocaleString("en-IN")} Kms Included`,
            desc: `₹${liveExtraKmRate}/km applies beyond included distance`,
            icon: Gauge,
          };
        }
        if (itemLower.includes("driver")) {
          return {
            title: "Driver Allowance & Night Stay",
            desc: "Driver food, day allowance and accommodation charges included",
            icon: UserCheck,
          };
        }
        if (itemLower.includes("airport")) {
          return {
            title: "Airport Transfer Assistance",
            desc: "Dedicated pickup & up to 60 mins complimentary waiting",
            icon: Plane,
          };
        }
        if (itemLower.includes("fuel") || itemLower.includes("ac") || itemLower.includes("vehicle") || itemLower.includes("cab")) {
          return {
            title: item,
            desc: "Included in your base booking quote",
            icon: Fuel,
          };
        }
        return {
          title: item,
          desc: "Included in your base booking quote",
          icon: CheckCircle2,
        };
      });
    }

    if (isAirport) {
      return [
        {
          title: `${includedKms.toLocaleString("en-IN")} Kms `,
          desc: `₹${liveExtraKmRate}/km applies in distance`,
          icon: Gauge,
        },
        {
          title: "Complimentary Airport Waiting",
          desc: "Up to 60 minutes free waiting time at the airport terminal",
          icon: Plane,
        },
        {
          title: "Driver Allowance & Luggage Help",
          desc: "Dedicated chauffeur with luggage assistance and food charges included",
          icon: UserCheck,
        },
        {
          title: "Clean AC Vehicle & Fuel",
          desc: "Pre-sanitized air-conditioned cab and all fuel expenses included",
          icon: Fuel,
        },
      ];
    }

    if (isRental) {
      return [
        {
          title: `Package: ${hourlyPackage || `${includedKms} Kms`}`,
          desc: "Dedicated chauffeur & cab at your disposal within package limits",
          icon: Clock,
        },
        {
          title: "Driver Allowance",
          desc: "Chauffeur charges and meal allowance included for the rental hours",
          icon: UserCheck,
        },
        {
          title: "Clean AC Vehicle & Fuel",
          desc: "Air-conditioned cab with all fuel included within package kilometers",
          icon: Fuel,
        },
      ];
    }

    if (isRound) {
      return [
        {
          title: `${includedKms.toLocaleString("en-IN")} Kms Roundtrip`,
          desc: `₹${liveExtraKmRate}/km applies in distance for return trip`,
          icon: Gauge,
        },
        {
          title: "Driver Allowance & Night Stay",
          desc: "Driver food, day allowance, and night stay charges included",
          icon: UserCheck,
        },
        {
          title: "Clean AC Vehicle & Fuel",
          desc: "Well-maintained sanitized AC cab with complete fuel charges included",
          icon: Fuel,
        },
      ];
    }

    // Outstation One-way default
    return [
      {
        title: `${includedKms.toLocaleString("en-IN")} Kms One-way`,
        desc: `₹${liveExtraKmRate}/km applies in distance`,
        icon: Gauge,
      },
      {
        title: "Driver Allowance",
        desc: "Driver food and accommodation (night stay) charges are included",
        icon: UserCheck,
      },
      {
        title: "Clean AC Vehicle & Fuel",
        desc: "Sanitized air-conditioned cab with all fuel expenses included",
        icon: Fuel,
      },
    ];
  }, [backendInclusions, includedKms, liveExtraKmRate, isAirport, isRental, isRound, hourlyPackage]);

  const exclusionsList = useMemo(() => {
    if (backendExclusions.length > 0) {
      return backendExclusions
        .filter((item) => {
          const itemLower = item.toLowerCase();
          if (isOneWay && (itemLower.includes("extra hour") || itemLower.includes("hourly"))) {
            return false;
          }
          return true;
        })
        .map((item) => {
        const itemLower = item.toLowerCase();
        if (itemLower.includes("toll") || itemLower.includes("state tax")) {
          return {
            title: "Toll & State Permit Taxes",
            desc: "Payable directly at toll plazas / state entry counters at actuals",
            icon: Receipt,
          };
        }
        if (itemLower.includes("parking")) {
          return {
            title: "Parking Charges",
            desc: "Airport or venue parking payable directly as per actual receipts",
            icon: Ticket,
          };
        }
        if (itemLower.includes("extra km") || itemLower.includes("kilometer")) {
          return {
            title: "Extra Kilometers",
            desc: `₹${liveExtraKmRate}/km applies beyond ${includedKms.toLocaleString("en-IN")} included km (not included in price)`,
            icon: Gauge,
          };
        }
        if (itemLower.includes("extra hour") || itemLower.includes("hourly")) {
          return {
            title: "Extra Hours",
            desc: `₹${liveExtraHourRate}/hour applies beyond scheduled trip duration (not included in price)`,
            icon: Clock,
          };
        }
        if (itemLower.includes("waiting")) {
          return {
            title: "Waiting Time",
            desc: `First ${liveWaitingTime} mins complimentary; ₹${liveExtraHourRate}/hour applies thereafter (not included in base fare)`,
            icon: Timer,
          };
        }
        if (itemLower.includes("night")) {
          return {
            title: `Night Driving Allowance (${liveNightWindow})`,
            desc: `₹${liveNightAllowance}/- applicable only if traveling between ${liveNightWindow}`,
            icon: Moon,
          };
        }
        if (itemLower.includes("gst")) {
          return {
            title: "GST (5%)",
            desc: "Statutory government tax added at final payment step",
            icon: Percent,
          };
        }
        return {
          title: item,
          desc: "To be paid as actuals during or after the journey",
          icon: XCircle,
        };
      });
    }

    if (isAirport) {
      return [
        {
          title: "Airport Parking & Entry",
          desc: "Payable directly at airport pickup / terminal counter as per actual slip",
          icon: Ticket,
        },
        {
          title: "Toll Taxes",
          desc: "Highway toll charges payable directly at toll plazas (if any)",
          icon: Receipt,
        },
        {
          title: "Extra Kilometers",
          desc: `₹${liveExtraKmRate}/km applicable beyond the included ${includedKms} km (not included in price)`,
          icon: Gauge,
        },
        {
          title: "Waiting Time",
          desc: `First ${liveWaitingTime} minutes complimentary; ₹${liveExtraHourRate}/hour applies thereafter (not included in price)`,
          icon: Timer,
        },
        {
          title: `Night Allowance (${liveNightWindow})`,
          desc: `₹${liveNightAllowance}/- applicable only if ride starts or runs between ${liveNightWindow}`,
          icon: Moon,
        },
      ];
    }

    if (isRental) {
      return [
        {
          title: "Toll & Parking Charges",
          desc: "Payable at actuals during the journey against official receipts",
          icon: Receipt,
        },
        {
          title: "Extra Kilometers",
          desc: `₹${liveExtraKmRate}/km applicable beyond package distance (not included in price)`,
          icon: Gauge,
        },
        {
          title: "Extra Rental Hours",
          desc: `₹${liveExtraHourRate}/hour applicable beyond booked package duration (not included in price)`,
          icon: Clock,
        },
        {
          title: "Waiting Time",
          desc: `First ${liveWaitingTime} mins complimentary; ₹${liveExtraHourRate}/hour applies thereafter (not included in price)`,
          icon: Timer,
        },
        {
          title: `Night Driving Charges (${liveNightWindow})`,
          desc: `₹${liveNightAllowance}/- applicable if trip extends between ${liveNightWindow}`,
          icon: Moon,
        },
      ];
    }

    // Outstation One-way & Roundtrip
    return [
      {
        title: "Tolls & State Permit Taxes",
        desc: "Payable directly at toll plazas and interstate state-tax border counters at actuals",
        icon: Receipt,
      },
      {
        title: "Parking Fees",
        desc: "Destination and sightseeing spot parking to be paid as per actual slips",
        icon: Ticket,
      },
      {
        title: "Extra Kilometers",
        desc: `₹${liveExtraKmRate}/km applies beyond ${includedKms.toLocaleString("en-IN")} included km (not included in price)`,
        icon: Gauge,
      },
      ...(isRound
        ? [
            {
              title: "Extra Hours",
              desc: `₹${liveExtraHourRate}/hour applies beyond scheduled trip duration (not included in price)`,
              icon: Clock,
            },
          ]
        : []),
      {
        title: "Waiting Time",
        desc: `First ${liveWaitingTime} mins complimentary; ₹${liveExtraHourRate}/hour applies thereafter (not included in price)`,
        icon: Timer,
      },
      {
        title: `Night Allowance (${liveNightWindow})`,
        desc: `₹${liveNightAllowance}/- applicable if journey continues between ${liveNightWindow}`,
        icon: Moon,
      },
    ];
  }, [backendExclusions, liveExtraKmRate, liveExtraHourRate, liveWaitingTime, liveNightAllowance, liveNightWindow, includedKms, isAirport, isRental, isRound, isOneWay]);

  /* ------------------------------- State -------------------------------- */
  // User Form
  const [pickupAddress, setPickupAddress] = useState(fromCity);
  const [pickupPincode, setPickupPincode] = useState("");
  const [fullName, setFullName] = useState("");
  const [gender, setGender] = useState("Male");
  const [mobileNumber, setMobileNumber] = useState("");
  const [emailId, setEmailId] = useState("");
  const [useAsBillingAddress, setUseAsBillingAddress] = useState(true);

  // Auto-fill from authenticated user session
  useEffect(() => {
    const user = getStoredUser();
    if (user) {
      if (user.name) setFullName(user.name);
      if (user.phone) {
        const clean = user.phone.replace(/[^0-9]/g, "");
        const tenDigit = clean.length >= 10 ? clean.slice(-10) : clean;
        setMobileNumber(tenDigit);
      }
      if (user.email) setEmailId(user.email);
    }
  }, []);

  // Pre-fill Pickup Details with the 'from' location passed from the fleet page
  useEffect(() => {
    if (fromCity) {
      setPickupAddress((prev) => prev || fromCity);
    }
  }, [fromCity]);

  // Add-ons
  const [addonPet, setAddonPet] = useState<boolean>(() => {
    return searchParams.get("petFriendly") === "true";
  });
  const [petCount, setPetCount] = useState(1);
  const [addonCarrier, setAddonCarrier] = useState(false);
  const [addonLanguage, setAddonLanguage] = useState(false);
  const [addonNewVehicle, setAddonNewVehicle] = useState(false);
  const [addonRefundable, setAddonRefundable] = useState(false);

  // Dynamic Addon Pricing loaded from live backend / admin settings
  const [addonPricing, setAddonPricing] = useState({
    petAllowance: 1001,
    roofCarrier: 157,
    language: 209,
    newVehicle: 262,
    sightseeing: 787,
    refundable: 751,
  });
  const [addonDetails, setAddonDetails] = useState<NonNullable<import("@/services/api").AddonPricingMap["details"]>>({});

  useEffect(() => {
    let isMounted = true;
    api.getAddons().then((pricing) => {
      if (isMounted && pricing) {
        setAddonPricing({
          petAllowance: pricing.petAllowance,
          roofCarrier: pricing.roofCarrier,
          language: pricing.language,
          newVehicle: pricing.newVehicle,
          sightseeing: pricing.sightseeing,
          refundable: pricing.refundable,
        });
        if (pricing.details) {
          setAddonDetails(pricing.details);
        }
      }
    }).catch((err) => {
      console.warn("Could not fetch live addons, using fallback pricing:", err);
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const PET_FEE = addonPricing.petAllowance;
  const CARRIER_FEE = addonPricing.roofCarrier;
  const LANGUAGE_FEE = addonPricing.language;
  const NEW_VEHICLE_FEE = addonPricing.newVehicle;
  const REFUNDABLE_FEE = addonPricing.refundable || 751;

  // Payment Option: "part" | "full"
  const [paymentOption, setPaymentOption] = useState<"part" | "full">("part");

  // Terms & Conditions / Privacy Policy Agreement
  const [agreedToTerms, setAgreedToTerms] = useState(true);

  // Fare Breakup Accordion & Mobile Fare Info Sheet
  const [showFareBreakup, setShowFareBreakup] = useState(true);
  const [showMobileFareInfo, setShowMobileFareInfo] = useState(false);
  const [showDiscountPopup, setShowDiscountPopup] = useState<boolean>(() => exactSavings > 0);
  const [animatedSavings, setAnimatedSavings] = useState<number>(0);

  useEffect(() => {
    if (!showDiscountPopup || exactSavings <= 0) return;
    setAnimatedSavings(0);
    let rafId = 0;
    const duration = 650;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      // Ease-out cubic for snappy, attractive count-up
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedSavings(Math.round(eased * exactSavings));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [showDiscountPopup, exactSavings]);

  // Booking Success Modal
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingId, setBookingId] = useState("");
  const [isMyBookingsOpen, setIsMyBookingsOpen] = useState(false);

  /* ---------------------------- Calculations ---------------------------- */
  const addonsTotal =
    (addonPet ? PET_FEE * petCount : 0) +
    (addonCarrier ? CARRIER_FEE : 0) +
    (addonLanguage ? LANGUAGE_FEE : 0) +
    (addonNewVehicle ? NEW_VEHICLE_FEE : 0) +
    (addonRefundable ? REFUNDABLE_FEE : 0);

  // Total pre-tax fare: Base Fare + Add-ons
  const finalTotal = baseFare + addonsTotal;

  // Base Advance is 20% of Base Fare (or live backend advance)
  const baseAdvance = liveAdvance > 0 ? liveAdvance : Math.round(baseFare * 0.2);

  // Pure advance (as it is, no GST / gateway charges)
  const partPayAmount = baseAdvance + addonsTotal;

  // GST (5%) & Payment Gateway Charges (3% in code) added at Cashfree checkout
  const gstCharge = Math.round(finalTotal * 0.05);
  const gatewayCharge = Math.round(finalTotal * 0.03);
  const totalExtraCharges = gstCharge + gatewayCharge;

  // Tax allocation
  const partPayTaxes = Math.round(totalExtraCharges * (partPayAmount / Math.max(1, finalTotal)));
  const fullPayTaxes = totalExtraCharges;

  // Exact tax-inclusive amounts
  const partPayRideAdvance = partPayAmount + partPayTaxes;       // Advance + GST + Gateway (shown on frontend)
  const fullPayTotalWithTaxes = finalTotal + fullPayTaxes;       // Base Fare + Add-ons + GST + Gateway

  // Amount sent to Cashfree gateway with GST & Gateway charges included
  const cashfreePayableAmount =
    paymentOption === "part" ? partPayRideAdvance : fullPayTotalWithTaxes;

  const payableNow = paymentOption === "part" ? partPayAmount : finalTotal;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentStepText, setPaymentStepText] = useState("Processing Booking...");

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pickupAddress.trim()) {
      alert("Please enter your exact pickup location (e.g. hotel, home, or airport terminal).");
      return;
    }
    const rawMobileDigits = mobileNumber.replace(/[^0-9]/g, "");
    if (!fullName.trim() || rawMobileDigits.length < 10) {
      alert("Please enter traveller name and a valid 10-digit mobile number.");
      return;
    }
    if (!agreedToTerms) {
      alert("Please check and agree to the Terms & Conditions and Privacy Policy to proceed.");
      return;
    }

    const tenDigitPhone = rawMobileDigits.slice(-10);
    const phoneWith91 = `91${tenDigitPhone}`;
    const displayPhone = `+91 ${tenDigitPhone}`;

    setIsSubmitting(true);
    setPaymentStepText("Pay now..");
    let finalId = `BB-${Math.floor(100000 + Math.random() * 900000)}`;

    try {
      const inferStateFromText = (txt: string): string | undefined => {
        const lower = (txt || "").toLowerCase();
        if (!lower) return undefined;
        const exact = CITIES.find((c) => c.name.toLowerCase() === lower.trim());
        if (exact?.state) return exact.state;
        const partial = CITIES.find((c) => lower.includes(c.name.toLowerCase()));
        if (partial?.state) return partial.state;
        if (/west bengal|kolkata|singur|howrah|hooghly|siliguri|durgapur|asansol|digha|mandarmani/i.test(lower)) return "West Bengal";
        if (/maharashtra|mumbai|pune|thane|navi mumbai|nagpur|nashik/i.test(lower)) return "Maharashtra";
        if (/delhi|new delhi/i.test(lower)) return "Delhi";
        if (/haryana|gurugram|gurgaon|faridabad/i.test(lower)) return "Haryana";
        if (/uttar pradesh|noida|lucknow|kanpur|varanasi|agra|prayagraj/i.test(lower)) return "Uttar Pradesh";
        if (/rajasthan|jaipur|udaipur|jodhpur|ajmer/i.test(lower)) return "Rajasthan";
        if (/bihar|patna|gaya|muzaffarpur/i.test(lower)) return "Bihar";
        if (/karnataka|bangalore|bengaluru|mysore|mysuru|mangalore/i.test(lower)) return "Karnataka";
        if (/telangana|hyderabad/i.test(lower)) return "Telangana";
        if (/tamil nadu|chennai|coimbatore|madurai/i.test(lower)) return "Tamil Nadu";
        if (/gujarat|ahmedabad|surat|vadodara|rajkot/i.test(lower)) return "Gujarat";
        if (/kerala|kochi|trivandrum|thiruvananthapuram|kozhikode/i.test(lower)) return "Kerala";
        if (/odisha|bhubaneswar|puri|cuttack/i.test(lower)) return "Odisha";
        if (/jharkhand|ranchi|jamshedpur|dhanbad/i.test(lower)) return "Jharkhand";
        if (/assam|guwahati/i.test(lower)) return "Assam";
        if (/punjab|chandigarh|ludhiana|amritsar/i.test(lower)) return "Punjab";
        if (/madhya pradesh|bhopal|indore/i.test(lower)) return "Madhya Pradesh";
        if (/goa|panaji/i.test(lower)) return "Goa";
        return undefined;
      };

      const sourceState =
        searchParams.get("state") ||
        inferStateFromText(fromCity) ||
        inferStateFromText(pickupAddress) ||
        "West Bengal";
      const pinMatch = pickupAddress.match(/\b[1-9][0-9]{5}\b/);
      const finalPin = pickupPincode.trim() || searchParams.get("pincode") || (pinMatch ? pinMatch[0] : "");

      // Connect to BroomBoom User Backend with '91' prefixed to mobile number
      const backendBooking = await api.createBooking({
        customerName: fullName.trim(),
        customerMobile: phoneWith91,
        customerEmail: emailId.trim(),
        serviceType:
          tripType.toLowerCase().includes("oneway") || tripType.toLowerCase().includes("one-way")
            ? "Outstation oneway"
            : tripType.toLowerCase().includes("round")
            ? "Outstation roundtrip"
            : tripType.toLowerCase().includes("hourly") || tripType.toLowerCase().includes("rental")
            ? "Hourly"
            : "Airport",
        rentalPackage: isRental ? hourlyPackage : undefined,
        state: sourceState,
        pincode: finalPin,
        pickupAddress: pickupAddress.trim(),
        dropAddress: `${toCity}, India`,
        fromCity: fromCity.trim(),
        toCity: toCity.trim(),
        distance: distanceParam ? `${distanceParam} km` : undefined,
        duration: durationParam ? (durationParam.includes('min') || durationParam.includes('hr') ? durationParam : `${Math.max(1, Math.round(parseInt(durationParam, 10)/60))} hrs`) : undefined,
        pickupLat: pickupLatParam || undefined,
        pickupLng: pickupLngParam || undefined,
        dropLat: dropLatParam || undefined,
        dropLng: dropLngParam || undefined,
        petFriendly: Boolean(addonPet),
        petCount: addonPet ? petCount : 0,
        addons: {
          petAllowance: addonPet,
          petCount: addonPet ? petCount : 0,
          roofCarrier: addonCarrier,
          language: addonLanguage,
          newVehicle: addonNewVehicle,
          refundableBooking: addonRefundable,
          refundable: addonRefundable,
        },
        source: "BroomBoom Web",
        searchDetails: {
          tripType,
          paymentOption,
          fromCity,
          toCity,
          hourlyPackage,
          airportMode: isAirport,
          flightNumber,
          cabName,
          cabCategory,
          addonsTotal,
          baseFare,
          discountPercent,
          petFee: addonPet ? PET_FEE * petCount : 0,
          roofCarrierFee: addonCarrier ? CARRIER_FEE : 0,
          languageFee: addonLanguage ? LANGUAGE_FEE : 0,
          newVehicleFee: addonNewVehicle ? NEW_VEHICLE_FEE : 0,
          refundableFee: addonRefundable ? REFUNDABLE_FEE : 0,
        },
        pickupDate: pickupDate || new Date().toISOString().split("T")[0],
        pickupTime: pickupTime || "10:00 AM",
        returnDate: isRound ? (dropDate || "") : "",
        returnTime: isRound ? (dropTime || "") : "",
        vehicleCategory: cabName || cabCategory || "Sedan",
        seater: parseInt(cabSeats, 10) || 4,
        fare: fullPayTotalWithTaxes,          // Base Fare + Add-ons + GST + Gateway
        advance: partPayAmount,               // Pure advance (as it is, no GST/gateway)
        rideAdvance: cashfreePayableAmount,   // Part Pay: partPayAmount + partPayTaxes (same as shown in frontend)
        ...(paymentOption === "full"
          ? {
              isAdvancedPayment: "No",
            }
          : {}),
        dueFare: paymentOption === "full" ? 0 : Math.max(0, finalTotal - partPayAmount),
        extraKm: `₹${liveExtraKmRate}/km`,
        extraHour: `₹${liveExtraHourRate}/hr`,
        waitingCharges: `₹${liveExtraHourRate}/hr (after ${liveWaitingTime} mins free)`,
        nightAllowance: `₹${liveNightAllowance} (${liveNightWindow})`,
        status: "Pending",
        paymentStatus: "PENDING",
      });

      if (backendBooking?.bookingId) {
        finalId = backendBooking.bookingId;
      } else {
        throw new Error("Backend did not return a valid booking ID.");
      }
    } catch (err: any) {
      console.error("Backend booking sync error:", err);
      alert(
        `Could not create booking before payment: ${
          err?.message || "Please check backend connection on port 5004"
        }`
      );
      setIsSubmitting(false);
      return;
    }

    setBookingId(finalId);

    // Save to user bookings locally with pending payment status
    try {
      const newBooking = {
        bookingId: finalId,
        date: new Date().toISOString(),
        tripType,
        fromCity,
        toCity,
        pickupDate,
        pickupTime,
        dropDate,
        dropTime,
        cabName,
        cabCategory,
        carImage: selectedCarImage,
        distance: distanceParam ? `${distanceParam} km` : `${includedKms} km`,
        includedKms,
        extraKm: `₹${liveExtraKmRate}/km`,
        extraHour: `₹${liveExtraHourRate}/hr`,
        waitingCharges: `₹${liveExtraHourRate}/hr (after ${liveWaitingTime} mins free)`,
        nightAllowance: `₹${liveNightAllowance} (${liveNightWindow})`,
        hourlyPackage: isRental ? hourlyPackage : undefined,
        status: "PENDING_PAYMENT",
        totalAmount: fullPayTotalWithTaxes,
        amountPaid: cashfreePayableAmount,
        remainingAmount: paymentOption === "full" ? 0 : Math.max(0, finalTotal - partPayAmount),
        paymentMode: paymentOption === "part" ? "Part Pay via Cashfree" : "Full Pay via Cashfree",
        addons: {
          petAllowance: addonPet,
          petCount: addonPet ? petCount : 0,
          roofCarrier: addonCarrier,
          language: addonLanguage,
          newVehicle: addonNewVehicle,
          refundableBooking: addonRefundable,
        },
        traveller: {
          name: fullName,
          phone: phoneWith91,
          displayPhone,
          email: emailId,
          pickupAddress,
        },
      };

      const existingRaw = localStorage.getItem("broomboom_user_bookings");
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      // Remove any duplicate if present
      const filtered = existing.filter((b: any) => b.bookingId !== finalId);
      filtered.unshift(newBooking);
      localStorage.setItem("broomboom_user_bookings", JSON.stringify(filtered));
    } catch {}

    // Request Cashfree payment session from backend & redirect to Cashfree checkout
    try {
      setPaymentStepText("Connecting to Cashfree Gateway...");
      const returnUrl = `${window.location.origin}/payment/status?bookingId=${finalId}&order_id={order_id}`;
      const cashfreeOrder = await api.createCashfreeOrder({
        bookingId: finalId,
        returnUrl,
        paymentOption,
        amount: cashfreePayableAmount,
      });

      if (cashfreeOrder?.paymentSessionId) {
        setPaymentStepText("Redirecting to Cashfree Checkout...");
        await triggerCashfreePayment({
          paymentSessionId: cashfreeOrder.paymentSessionId,
          environment: cashfreeOrder.environment || "sandbox",
          redirectTarget: "_self",
        });
        return;
      } else {
        throw new Error(cashfreeOrder?.message || "Payment session could not be created.");
      }
    } catch (payErr: any) {
      console.error("Cashfree redirection error:", payErr);
      alert(
        `Could not initiate Cashfree payment: ${
          payErr?.message || "Please check backend connection on port 5004"
        }`
      );
      setIsSubmitting(false);
    }
  };

  const inr = (val: number) => `₹${val.toLocaleString("en-IN")}`;

  return (
    <div className="min-h-screen bg-[#edf2f7] text-slate-800 flex flex-col font-sans relative selection:bg-amber-400 selection:text-slate-950">
      {/* Top Header Banner matching Reference Screenshot (Image 2) */}
      <header className="bg-[#0b1f38] text-white py-2.5 sm:py-3.5 px-3 sm:px-8 shadow-sm sticky top-0 z-40 border-b border-slate-900">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <Link
              href="/fleet"
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition flex items-center gap-1 text-xs font-bold shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden xs:inline">Back</span>
            </Link>
            <span className="text-slate-600 hidden xs:inline">|</span>
            <h1 className="text-sm sm:text-lg font-bold tracking-tight text-white truncate">
              Review booking
            </h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsMyBookingsOpen(true)}
              className="hidden sm:inline text-xs font-bold text-amber-400 hover:text-amber-300 transition"
            >
              My Bookings
            </button>
            <Link
              href="/"
              className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black uppercase tracking-wider transition shadow-sm shrink-0"
              title="Back to BroomBoom Home"
            >
              <img
                src="/logo.png"
                alt="BroomBoom Logo"
                className="w-4 h-4 sm:w-5 sm:h-5 rounded-md object-contain"
              />
              <span>BROOMBOOM</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="max-w-[1200px] w-full mx-auto px-3 sm:px-6 py-3 sm:py-6 pb-40 lg:pb-12 flex-1 relative z-10">
        <form onSubmit={handleBookingSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start">
          
          {/* ================================================================ */}
          {/* LEFT COLUMN (Card 1: Summary + Inclusions, Card 2: Addons, 3: Traveller) */}
          {/* ================================================================ */}
          <div className="lg:col-span-8 space-y-3.5 sm:space-y-5">
            
            {/* 1. Trip Summary Card with INCLUSIONS integrated (matching Image 3) */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
              {/* Light Blue Header Section */}
              <div className="bg-[#ebf4fe] border-b border-blue-100/80 p-3 sm:p-5">
                <div className="text-[11px] font-semibold text-slate-600 mb-0.5 sm:mb-1">
                  {tripType}
                </div>
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-sm sm:text-base font-black text-slate-900 leading-snug">
                  <span>{fromCity}</span>
                  <span className="text-slate-400 font-normal">&gt;</span>
                  <span>{toCity}</span>
                  {tripType.toLowerCase().includes("round") && (
                    <>
                      <span className="text-slate-400 font-normal">&gt;</span>
                      <span>{fromCity}</span>
                    </>
                  )}
                </div>
                <div className="flex items-start sm:items-center gap-1.5 sm:gap-2 mt-1.5 text-xs font-bold text-slate-800">
                  <Calendar className="w-3.5 h-3.5 text-slate-600 shrink-0 mt-0.5 sm:mt-0" />
                  <span className="leading-snug">
                    {pickupDateDisplay}, {pickupTime}{isRound && dropDate ? ` - ${dropDateDisplay}, ${dropTime}` : ""}
                  </span>
                </div>
              </div>

              {/* White Cab Detail Row */}
              <div className="p-3 sm:p-5 flex items-center justify-between gap-3 sm:gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                    <h3 className="text-sm sm:text-lg font-black text-slate-900 leading-tight">
                      {cabName}
                    </h3>
                    {modelBadgeText && (
                      <span className="px-1.5 sm:px-2 py-0.5 rounded bg-[#0066cc] text-white text-[9px] sm:text-[10px] font-bold uppercase tracking-wider">
                        {modelBadgeText}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">{modelType}</p>
                  <p className="text-[11px] sm:text-xs font-semibold text-slate-600 mt-1 sm:mt-2 uppercase tracking-wide">
                    {cabCategory} • AC • {cabSeats} Seats
                  </p>
                </div>

                <div className="w-20 sm:w-28 h-14 sm:h-20 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center p-1 sm:p-1.5 shrink-0 overflow-hidden shadow-xs">
                  <img
                    src={selectedCarImage}
                    alt={cabName}
                    className="w-full h-full object-contain drop-shadow-xs"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* MOTU CABS Partner Banner */}
              <div className="bg-gradient-to-r from-amber-50/70 via-slate-50 to-amber-50/40 border-y border-amber-200/50 px-3 sm:px-5 py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-amber-400/20 border border-amber-300/60 flex items-center justify-center shrink-0 shadow-2xs">
                    <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-amber-700" />
                  </div>
                  <div className="text-[11px] sm:text-xs">
                    <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                      <span className="font-extrabold text-slate-900">Our Top Rated Fleet Partner</span>
                      <span className="inline-flex items-center gap-0.5 px-1.5 sm:px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[9px] sm:text-[10px] font-extrabold">
                        ★ 4.9 / 5
                      </span>
                    </div>
                    <div className="text-[10px] sm:text-[11px] text-slate-500 mt-0.5">
                      100% Verified Commercial Chauffeurs &amp; GPS Tracked Cabs
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2.5">
                  {/* MOTU CABS Brand Logo Badge */}
                  <div className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg sm:rounded-xl bg-slate-950 text-white shadow-sm border border-slate-800">
                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-md sm:rounded-lg bg-gradient-to-tr from-amber-500 to-amber-300 text-slate-950 flex items-center justify-center font-black shadow-xs shrink-0">
                      <Car className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-slate-950 stroke-[2.5]" />
                    </div>
                    <div className="flex flex-col leading-none text-left">
                      <span className="font-black text-[10px] sm:text-xs tracking-wider uppercase">
                        MOTU <span className="text-amber-400">CABS</span>
                      </span>
                      <span className="text-[7px] sm:text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                        Fleet Partner
                      </span>
                    </div>
                  </div>

                  {/* Group Company Pill */}
                  <span className="text-[9px] sm:text-[10px] font-extrabold text-amber-950 bg-amber-100/90 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg sm:rounded-xl border border-amber-300/80 shadow-2xs flex items-center gap-1 sm:gap-1.5 shrink-0">
                    <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-600 shrink-0" />
                    <span>BroomBoom Group Company</span>
                  </span>
                </div>
              </div>

              {/* INCLUSIONS & EXCLUSIONS Section */}
              <div className="p-3 sm:p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 mb-3 sm:mb-4 pb-2.5 sm:pb-3 border-b border-slate-100">
                  <div>
                    <h4 className="text-xs sm:text-sm font-black uppercase tracking-wider text-slate-900 flex items-center gap-2">
                      <span>Fare Inclusions &amp; Exclusions</span>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full normal-case">
                        100% Transparent Pricing
                      </span>
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Review what is covered in your ride fare and what is payable as actuals
                    </p>
                  </div>

                  {/* Filter Pills */}
                  <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl self-start sm:self-auto shrink-0">
                    <button
                      type="button"
                      onClick={() => setIncTab("all")}
                      className={`hidden sm:inline-flex px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                        incTab === "all"
                          ? "bg-white text-slate-950 shadow-xs"
                          : "text-slate-600 hover:text-slate-950"
                      }`}
                    >
                      All
                    </button>
                    <button
                      type="button"
                      onClick={() => setIncTab("inclusions")}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                        incTab === "inclusions"
                          ? "bg-emerald-600 text-white shadow-xs"
                          : "text-emerald-700 hover:text-emerald-800"
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Inclusions</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIncTab("exclusions")}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                        incTab === "exclusions"
                          ? "bg-rose-600 text-white shadow-xs"
                          : "text-rose-700 hover:text-rose-800"
                      }`}
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Exclusions</span>
                    </button>
                  </div>
                </div>

                {/* Content Grid */}
                <div className={`grid gap-4 ${incTab === "all" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"}`}>
                  {/* INCLUSIONS COLUMN */}
                  {(incTab === "all" || incTab === "inclusions") && (
                    <div className="bg-emerald-50/40 border border-emerald-200/70 rounded-2xl p-4">
                      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-emerald-100">
                        <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                        <span className="text-xs font-black uppercase tracking-wider text-emerald-900">
                          Included In This Fare
                        </span>
                        <span className="ml-auto text-[10px] font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                          {inclusionsList.length} Items
                        </span>
                      </div>

                      <div className="space-y-3">
                        {inclusionsList.map((inc, i) => {
                          const IconComp = inc.icon || CheckCircle2;
                          return (
                            <div key={i} className="flex items-start gap-2.5">
                              <div className="w-7 h-7 rounded-lg bg-emerald-100/80 border border-emerald-200/80 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                                <IconComp className="w-3.5 h-3.5" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="text-xs sm:text-sm font-bold text-slate-900 leading-snug flex items-center gap-1.5">
                                  <span>{inc.title}</span>
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                </div>
                                <div className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                                  {inc.desc}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* EXCLUSIONS COLUMN */}
                  {(incTab === "all" || incTab === "exclusions") && (
                    <div className="bg-rose-50/30 border border-rose-200/70 rounded-2xl p-4">
                      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-rose-100">
                        <div className="w-6 h-6 rounded-full bg-rose-600 text-white flex items-center justify-center shrink-0">
                          <X className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                        <span className="text-xs font-black uppercase tracking-wider text-rose-900">
                          Exclusions &amp; Extra Charges
                        </span>
                        <span className="ml-auto text-[10px] font-extrabold text-rose-700 bg-rose-100 px-2 py-0.5 rounded-full">
                          Payable as Actuals
                        </span>
                      </div>

                      <div className="space-y-3">
                        {exclusionsList.map((exc, i) => {
                          const IconComp = exc.icon || XCircle;
                          return (
                            <div key={i} className="flex items-start gap-2.5">
                              <div className="w-7 h-7 rounded-lg bg-rose-100/80 border border-rose-200/80 text-rose-600 flex items-center justify-center shrink-0 mt-0.5">
                                <IconComp className="w-3.5 h-3.5" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="text-xs sm:text-sm font-bold text-slate-900 leading-snug flex items-center gap-1.5">
                                  <span>{exc.title}</span>
                                  <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                                </div>
                                <div className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                                  {exc.desc}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 2. TRIP ADD-ONS & COMFORT UPGRADES (matching Image 6 & Image 4) */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-4 sm:p-5">
              <h3 className="text-sm sm:text-base font-black text-slate-900 uppercase tracking-wide mb-3.5">
                TRIP ADD-ONS &amp; COMFORT UPGRADES
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {/* Add-on 0: Travel with Pet */}
                <div
                  className={`p-3.5 rounded-xl border transition-all flex flex-col justify-between gap-2.5 ${
                    addonPet
                      ? "border-amber-400 bg-amber-50/50 ring-1 ring-amber-300"
                      : "border-slate-200 hover:border-slate-300 bg-white"
                  }`}
                >
                  <label className="flex items-start gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={addonPet}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        setAddonPet(checked);
                        if (checked && petCount < 1) setPetCount(1);
                      }}
                      className="w-4 h-4 mt-0.5 rounded accent-amber-500 cursor-pointer"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-bold text-slate-900">
                          {addonDetails.petAllowance?.name || "Travel with Pet (Pet Allowance)"}
                        </span>
                        <span className="text-xs sm:text-sm font-black text-slate-900 whitespace-nowrap">
                          +{inr(PET_FEE * (addonPet ? petCount : 1))}
                        </span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                        {addonDetails.petAllowance?.description || `Sanitized pet-friendly cab with protective seat covers (₹${PET_FEE.toLocaleString('en-IN')} per pet)`}
                      </p>
                    </div>
                  </label>

                  {/* Quantity Stepper when checked */}
                  {addonPet && (
                    <div className="flex items-center justify-between pt-2 border-t border-amber-200/80 pl-7">
                      <span className="text-xs font-semibold text-slate-700">
                        Number of pets:
                      </span>
                      <div className="flex items-center gap-1.5 bg-white rounded-lg border border-amber-300 px-2 py-0.5 shadow-2xs">
                        <button
                          type="button"
                          disabled={petCount <= 1}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            if (petCount > 1) setPetCount(petCount - 1);
                          }}
                          className={`w-6 h-6 flex items-center justify-center rounded transition-colors ${
                            petCount <= 1
                              ? "text-slate-300 cursor-not-allowed"
                              : "text-slate-700 hover:text-amber-800 hover:bg-amber-100 cursor-pointer"
                          }`}
                          title="Decrease pet count"
                          aria-label="Decrease pet count"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-black text-slate-950 min-w-5 text-center">
                          {petCount}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setPetCount(petCount + 1);
                          }}
                          className="w-6 h-6 flex items-center justify-center rounded text-slate-700 hover:text-amber-800 hover:bg-amber-100 cursor-pointer transition-colors"
                          title="Increase pet count"
                          aria-label="Increase pet count"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Add-on 1: Upgrade to Refundable Booking */}
                <label
                  className={`p-3.5 rounded-xl border transition-all flex items-start gap-3 cursor-pointer ${
                    addonRefundable
                      ? "border-amber-400 bg-amber-50/50 ring-1 ring-amber-300"
                      : "border-slate-200 hover:border-slate-300 bg-white"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={addonRefundable}
                    onChange={(e) => setAddonRefundable(e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded accent-amber-500 cursor-pointer"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-bold text-slate-900">
                        {addonDetails.refundable?.name || "Upgrade to Refundable booking"}
                      </span>
                      <span className="text-xs sm:text-sm font-black text-slate-900">
                        +{inr(REFUNDABLE_FEE)}
                      </span>
                    </div>
                    <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                      {addonDetails.refundable?.description || "100% full refund guarantee on cancellation up to 6 hours before pickup"}
                    </p>
                  </div>
                </label>

                {/* Add-on: Luggage Roof Carrier */}
                <label
                  className={`p-3.5 rounded-xl border transition-all flex items-start gap-3 cursor-pointer ${
                    addonCarrier
                      ? "border-amber-400 bg-amber-50/50 ring-1 ring-amber-300"
                      : "border-slate-200 hover:border-slate-300 bg-white"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={addonCarrier}
                    onChange={(e) => setAddonCarrier(e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded accent-amber-500 cursor-pointer"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-bold text-slate-900">
                        {addonDetails.roofCarrier?.name || "Luggage Roof Carrier"}
                      </span>
                      <span className="text-xs sm:text-sm font-black text-slate-900">
                        +{inr(CARRIER_FEE)}
                      </span>
                    </div>
                    <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                      {addonDetails.roofCarrier?.description || "Extra roof carrier space for large travel bags"}
                    </p>
                  </div>
                </label>

                {/* Add-on 2: Preferred Language */}
                <label
                  className={`p-3.5 rounded-xl border transition-all flex items-start gap-3 cursor-pointer ${
                    addonLanguage
                      ? "border-amber-400 bg-amber-50/50 ring-1 ring-amber-300"
                      : "border-slate-200 hover:border-slate-300 bg-white"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={addonLanguage}
                    onChange={(e) => setAddonLanguage(e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded accent-amber-500 cursor-pointer"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-bold text-slate-900">
                        {addonDetails.language?.name || "Preferred Driver Language"}
                      </span>
                      <span className="text-xs sm:text-sm font-black text-slate-900">
                        +{inr(LANGUAGE_FEE)}
                      </span>
                    </div>
                    <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                      {addonDetails.language?.description || "Assigns driver fluent in English, Hindi, or Bengali"}
                    </p>
                  </div>
                </label>

                {/* Add-on 3: New Vehicle Guarantee */}
                <label
                  className={`p-3.5 rounded-xl border transition-all flex items-start gap-3 cursor-pointer ${
                    addonNewVehicle
                      ? "border-amber-400 bg-amber-50/50 ring-1 ring-amber-300"
                      : "border-slate-200 hover:border-slate-300 bg-white"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={addonNewVehicle}
                    onChange={(e) => setAddonNewVehicle(e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded accent-amber-500 cursor-pointer"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-bold text-slate-900">
                        {addonDetails.newVehicle?.name || "New Vehicle (2023+)"}
                      </span>
                      <span className="text-xs sm:text-sm font-black text-slate-900">
                        +{inr(NEW_VEHICLE_FEE)}
                      </span>
                    </div>
                    <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                      {addonDetails.newVehicle?.description || "Promised latest 2023 or newer car model with pristine interior"}
                    </p>
                  </div>
                </label>
              </div>
            </div>

            {/* 3. Traveller Details (matching Image 4) */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-4 sm:p-5 space-y-4">
              <h3 className="text-sm sm:text-base font-black text-slate-900 uppercase tracking-wide">
                Traveller Details
              </h3>

              {/* Pickup Location */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Pickup Details
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={pickupAddress}
                    onChange={(e) => setPickupAddress(e.target.value)}
                    placeholder="ENTER PICKUP LOCATION"
                    className="w-full pl-10 pr-4 py-3 bg-[#f5f6f8] rounded-xl border border-slate-200 focus:border-amber-400 focus:bg-white focus:ring-1 focus:ring-amber-200 text-xs sm:text-sm font-bold text-slate-900 outline-none transition uppercase placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Traveller Contact Details */}
              <div className="pt-2">
                <label className="block text-xs font-semibold text-slate-600 mb-2">
                  Traveller Contact Details
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  {/* Full Name */}
                  <div className="sm:col-span-8">
                    <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">
                      FULL NAME
                    </div>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-amber-400 focus:ring-1 focus:ring-amber-200 text-xs sm:text-sm font-bold text-slate-900 outline-none transition"
                    />
                  </div>

                  {/* Gender */}
                  <div className="sm:col-span-4">
                    <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">
                      GENDER
                    </div>
                    <div className="relative">
                      <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-amber-400 focus:ring-1 focus:ring-amber-200 text-xs sm:text-sm font-bold text-slate-900 outline-none transition appearance-none cursor-pointer bg-white"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                  {/* Mobile Number */}
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">
                      MOBILE NUMBER
                    </div>
                    <div className="flex items-center rounded-xl border border-slate-300 focus-within:border-amber-400 focus-within:ring-1 focus-within:ring-amber-200 overflow-hidden bg-white">
                      <span className="px-3 text-xs font-bold text-slate-600 bg-slate-50 border-r border-slate-200">
                        +91
                      </span>
                      <input
                        type="tel"
                        required
                        value={mobileNumber}
                        onChange={(e) => {
                          let clean = e.target.value.replace(/[^0-9]/g, "");
                          if (clean.length === 12 && clean.startsWith("91")) {
                            clean = clean.slice(2);
                          }
                          setMobileNumber(clean.slice(0, 10));
                        }}
                        maxLength={10}
                        placeholder="10-digit mobile"
                        className="w-full px-3 py-2.5 text-xs sm:text-sm font-bold text-slate-900 outline-none bg-transparent"
                      />
                    </div>
                  </div>

                  {/* Email ID */}
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase mb-1 flex items-center justify-between">
                      <span>EMAIL ID</span>
                      <span className="text-[10px] text-slate-400 font-normal lowercase">(optional)</span>
                    </div>
                    <input
                      type="email"
                      value={emailId}
                      onChange={(e) => setEmailId(e.target.value)}
                      placeholder="e.g. name@email.com (optional)"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-amber-400 focus:ring-1 focus:ring-amber-200 text-xs sm:text-sm font-bold text-slate-900 outline-none transition"
                    />
                  </div>
                </div>

                {/* Login link & Billing Checkbox */}
                <div className="pt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400">Or</span>
                    <button
                      type="button"
                      onClick={() => alert("Logged in as " + fullName)}
                      className="text-[#0066cc] hover:underline font-bold flex items-center gap-1 uppercase text-xs"
                    >
                      <UserIcon className="w-3.5 h-3.5" />
                      <span>LOG INTO EXISTING ACCOUNT</span>
                    </button>
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer select-none text-slate-700 font-medium">
                  </label>
                </div>
              </div>

              {/* Legal Terms Disclaimer */}
             
            </div>
          </div>

          {/* ================================================================ */}
          {/* RIGHT COLUMN (Fare Breakup & Payment Options)                    */}
          {/* ================================================================ */}
          <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-4">
            
            {/* 1. Fare Breakup & Total Fare Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs overflow-hidden">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-wide">
                  Fare Breakup
                </h3>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  Transparent Pricing
                </span>
              </div>

              <div className="space-y-3 pt-3 text-xs">
                {/* Base Fare */}
                <div>
                  <div className="flex justify-between font-bold text-slate-800">
                    <span>Base Trip Fare</span>
                    <span>{inr(baseFare)}</span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5 flex flex-wrap gap-x-2 gap-y-0.5">
                    <span>{includedKms} km included</span>
                    <span>•</span>
                    <span>Excl: Extra km ₹{liveExtraKmRate}/km</span>
                    {!isOneWay && (
                      <>
                        <span>•</span>
                        <span>Extra hr ₹{liveExtraHourRate}/hr</span>
                      </>
                    )}
                    <span>•</span>
                    <span>Waiting {liveWaitingTime} mins</span>
                    <span>•</span>
                    <span>Night ₹{liveNightAllowance}</span>
                  </div>
                </div>

                {/* Add-ons if any */}
                {addonsTotal > 0 && (
                  <div className="pt-2 border-t border-slate-100">
                    <div className="flex justify-between font-bold text-slate-800">
                      <span>Selected Add-ons</span>
                      <span>+{inr(addonsTotal)}</span>
                    </div>
                    <div className="text-[11px] text-slate-400 space-y-0.5 mt-0.5">
                      {addonPet && (
                        <div className="flex justify-between">
                          <span>{addonDetails.petAllowance?.name || "Pet Allowance"} ({petCount} {petCount === 1 ? "pet" : "pets"})</span>
                          <span>+{inr(PET_FEE * petCount)}</span>
                        </div>
                      )}
                      {addonCarrier && <div className="flex justify-between"><span>{addonDetails.roofCarrier?.name || "Luggage Roof Carrier"}</span><span>+{inr(CARRIER_FEE)}</span></div>}
                      {addonRefundable && <div className="flex justify-between"><span>{addonDetails.refundable?.name || "Upgrade to Refundable Booking"}</span><span>+{inr(REFUNDABLE_FEE)}</span></div>}
                      {addonLanguage && <div className="flex justify-between"><span>{addonDetails.language?.name || "Driver Language"}</span><span>+{inr(LANGUAGE_FEE)}</span></div>}
                      {addonNewVehicle && <div className="flex justify-between"><span>{addonDetails.newVehicle?.name || "New Vehicle (2023+)"}</span><span>+{inr(NEW_VEHICLE_FEE)}</span></div>}
                    </div>
                  </div>
                )}

                {/* Total Fare Final Row */}
                <div className="pt-3.5 border-t-2 border-slate-200 mt-3 bg-amber-50/80 -mx-4 sm:-mx-5 p-4 sm:p-5 border-t border-amber-200/90 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-black uppercase tracking-wider text-slate-700">
                      TOTAL FARE
                    </div>
                  </div>
                  <div className="flex flex-col items-end leading-tight">
                    {exactSavings > 0 && (
                      <span className="text-sm text-slate-400 line-through decoration-red-500 decoration-2 font-bold">
                        {inr(finalTotal + exactSavings)}
                      </span>
                    )}
                    <div className="text-2xl sm:text-[26px] font-black text-slate-950">
                      {inr(finalTotal)}
                    </div>
                  </div>
                </div>

                {/* Terms, Conditions & Privacy Checkbox below Total Fare */}
                <div className="pt-3.5 -mx-4 sm:-mx-5 -mb-4 sm:-mb-5 p-4 sm:p-5 bg-slate-50/90 border-t border-slate-200">
                  <label className="flex items-start gap-2.5 cursor-pointer select-none group">
                    <input
                      type="checkbox"
                      checked={agreedToTerms}
                      onChange={(e) => setAgreedToTerms(e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded border-slate-300 text-amber-500 focus:ring-amber-400 cursor-pointer accent-amber-500 shrink-0"
                    />
                    <span className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
                      I have read and agree to BroomBoom&apos;s{" "}
                      <Link href="/terms-and-conditions" target="_blank" className="text-blue-600 hover:underline font-semibold">
                        Terms &amp; Conditions
                      </Link>
                      ,{" "}
                      <Link href="/privacy-policy" target="_blank" className="text-blue-600 hover:underline font-semibold">
                        Privacy Policy
                      </Link>{" "}
                      &amp;{" "}
                      <Link href="/user-terms" target="_blank" className="text-blue-600 hover:underline font-semibold">
                        User Terms
                      </Link>
                      .
                    </span>
                  </label>
                  {!agreedToTerms && (
                    <div className="text-[10px] text-amber-600 font-semibold mt-1.5 ml-6">
- Please check this box to agree before proceeding to payment
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 2. Payment Options Card (Desktop only; mobile uses sticky bottom bar below) */}
            <div className="hidden lg:block bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-3">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-wide">
                Payment options
              </h3>

              {exactSavings > 0 && (
                <div className="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{inr(exactSavings)} instant discount applied</span>
                </div>
              )}

              {/* Option 1: Part Pay */}
              <label
                className={`relative p-3.5 rounded-xl border transition-all flex items-start justify-between gap-3 cursor-pointer ${
                  exactSavings > 0 ? "pt-5" : ""
                } ${
                  paymentOption === "part"
                    ? "border-amber-400 bg-amber-50/60 ring-1 ring-amber-300"
                    : "border-slate-200 hover:border-slate-300 bg-white"
                }`}
              >
                {exactSavings > 0 && (
                  <span className="absolute top-0 right-0 px-2 py-0.5 rounded-bl-lg rounded-tr-[11px] bg-emerald-700 text-white text-[9px] font-black uppercase tracking-wider leading-none">
                    SAVE {inr(exactSavings)}
                  </span>
                )}
                <div className="flex items-start gap-2.5">
                  <input
                    type="radio"
                    name="payOption"
                    checked={paymentOption === "part"}
                    onChange={() => setPaymentOption("part")}
                    className="mt-0.5 w-4 h-4 accent-amber-500 cursor-pointer"
                  />
                  <div>
                    <div className="text-xs font-black text-slate-900">
                      Pay Advance Token{addonsTotal > 0 ? " + Add-ons" : ""}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Pay balance {inr(Math.max(0, finalTotal - partPayAmount))} to driver</div>
                  </div>
                </div>
                <div className="flex flex-col items-end shrink-0 text-right leading-tight">
                  {exactSavings > 0 && (
                    <span className="text-[11px] text-slate-400 line-through decoration-red-500 decoration-[1.5px] font-semibold">
                      {inr(partPayRideAdvance + exactSavings)}
                    </span>
                  )}
                  <span className="text-sm font-black text-slate-950">
                    {inr(partPayRideAdvance)}
                  </span>
                </div>
              </label>

              {/* Option 2: Full Pay */}
              <label
                className={`relative p-3.5 rounded-xl border transition-all flex items-start justify-between gap-3 cursor-pointer ${
                  exactSavings > 0 ? "pt-5" : ""
                } ${
                  paymentOption === "full"
                    ? "border-amber-400 bg-amber-50/60 ring-1 ring-amber-300"
                    : "border-slate-200 hover:border-slate-300 bg-white"
                }`}
              >
                {exactSavings > 0 && (
                  <span className="absolute top-0 right-0 px-2 py-0.5 rounded-bl-lg rounded-tr-[11px] bg-emerald-700 text-white text-[9px] font-black uppercase tracking-wider leading-none">
                    SAVE {inr(exactSavings)}
                  </span>
                )}
                <div className="flex items-start gap-2.5">
                  <input
                    type="radio"
                    name="payOption"
                    checked={paymentOption === "full"}
                    onChange={() => setPaymentOption("full")}
                    className="mt-0.5 w-4 h-4 accent-amber-500 cursor-pointer"
                  />
                  <div>
                    <div className="text-xs font-black text-slate-900">Pay Full 100%</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Complete amount with zero cash hassle</div>
                  </div>
                </div>
                <div className="flex flex-col items-end shrink-0 text-right leading-tight">
                  {exactSavings > 0 && (
                    <span className="text-[11px] text-slate-400 line-through decoration-red-500 decoration-[1.5px] font-semibold">
                      {inr(fullPayTotalWithTaxes + exactSavings)}
                    </span>
                  )}
                  <span className="text-sm font-black text-slate-950">
                    {inr(fullPayTotalWithTaxes)}
                  </span>
                </div>
              </label>

              {/* CTA PAY NOW Button */}
              <button
                type="submit"
                disabled={isSubmitting || !agreedToTerms}
                title={!agreedToTerms ? "Please accept Terms & Conditions and Privacy Policy" : undefined}
                className="w-full py-3.5 px-6 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-slate-950 font-black text-sm uppercase tracking-wider transition active:scale-95 shadow-md shadow-amber-400/20 border border-amber-300 text-center cursor-pointer mt-2 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    <span>{paymentStepText}</span>
                  </>
                ) : (
                  <span>PAY NOW ({inr(cashfreePayableAmount)})</span>
                )}
              </button>
            </div>

          </div>

          {/* ================================================================ */}
          {/* MOBILE STICKY BOTTOM PAYMENT BAR                                 */}
          {/* ================================================================ */}
          <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden shadow-[0_-6px_24px_rgba(11,31,56,0.28)]">
            {/* Top Callout Banner */}
            <div className="bg-amber-50 border-t border-amber-200 px-3.5 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-[13px] font-bold text-[#0b1f38] leading-snug">
              {paymentOption === "part" ? (
                <>
                  Pay <span className="font-black">{inr(partPayRideAdvance)}</span> in advance to reserve and rest{" "}
                  <span className="font-black">{inr(Math.max(0, finalTotal - partPayAmount))}</span> to driver.
                </>
              ) : (
                <>
                  Pay full <span className="font-black">{inr(fullPayTotalWithTaxes)}</span> now with zero cash hassle.
                </>
              )}
            </div>

            {/* Dark Navy Bar matching Header */}
            <div className="bg-[#0b1f38] text-white px-3 sm:px-6 flex items-center justify-between gap-2 min-[420px]:gap-3 sm:gap-5 pb-[env(safe-area-inset-bottom)]">
              {/* Left: Part Pay & Full Pay Radio Options */}
              <div className="flex items-stretch flex-1 sm:flex-none min-w-0">
                {/* Option 1: Part Pay */}
                <label className="relative flex-1 sm:flex-none flex items-center justify-center sm:justify-start gap-1.5 min-[420px]:gap-2.5 py-3 sm:py-3.5 px-1 sm:pr-6 cursor-pointer select-none min-w-0">
                  {paymentOption === "part" && (
                    <span
                      aria-hidden="true"
                      className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-amber-50 absolute top-0 left-1/2 -translate-x-1/2"
                    />
                  )}
                  <input
                    type="radio"
                    name="payOptionMobile"
                    checked={paymentOption === "part"}
                    onChange={() => setPaymentOption("part")}
                    className="sr-only"
                  />
                  <span
                    className={`w-5 h-5 min-[420px]:w-[22px] min-[420px]:h-[22px] sm:w-6 sm:h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                      paymentOption === "part"
                        ? "border-amber-400"
                        : "border-slate-400"
                    }`}
                  >
                    {paymentOption === "part" && (
                      <span className="w-2.5 h-2.5 min-[420px]:w-3 min-[420px]:h-3 rounded-full bg-amber-400" />
                    )}
                  </span>
                  <div className="flex flex-col leading-tight gap-0.5 min-w-0">
                    <span
                      className={`text-xs min-[420px]:text-[13px] sm:text-sm whitespace-nowrap ${
                        paymentOption === "part"
                          ? "text-white font-bold"
                          : "text-slate-400 font-semibold"
                      }`}
                    >
                      Part Pay
                    </span>
                    {exactSavings > 0 && (
                      <span className="text-[10px] min-[420px]:text-[11px] sm:text-xs text-slate-400 line-through decoration-red-400 decoration-[1.5px] font-semibold tabular-nums whitespace-nowrap">
                        {inr(partPayRideAdvance + exactSavings)}
                      </span>
                    )}
                    <span
                      className={`text-sm min-[420px]:text-[15px] sm:text-lg font-black tabular-nums whitespace-nowrap ${
                        paymentOption === "part" ? "text-white" : "text-slate-200"
                      }`}
                    >
                      {inr(partPayRideAdvance)}
                    </span>
                  </div>
                </label>

                {/* Subtle Divider */}
                <div className="w-px bg-white/15 my-3.5 shrink-0" aria-hidden="true" />

                {/* Option 2: Full Pay */}
                <label className="relative flex-1 sm:flex-none flex items-center justify-center sm:justify-start gap-1.5 min-[420px]:gap-2.5 py-3 sm:py-3.5 px-1 sm:pl-6 cursor-pointer select-none min-w-0">
                  {paymentOption === "full" && (
                    <span
                      aria-hidden="true"
                      className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-amber-50 absolute top-0 left-1/2 -translate-x-1/2"
                    />
                  )}
                  <input
                    type="radio"
                    name="payOptionMobile"
                    checked={paymentOption === "full"}
                    onChange={() => setPaymentOption("full")}
                    className="sr-only"
                  />
                  <span
                    className={`w-5 h-5 min-[420px]:w-[22px] min-[420px]:h-[22px] sm:w-6 sm:h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                      paymentOption === "full"
                        ? "border-amber-400"
                        : "border-slate-400"
                    }`}
                  >
                    {paymentOption === "full" && (
                      <span className="w-2.5 h-2.5 min-[420px]:w-3 min-[420px]:h-3 rounded-full bg-amber-400" />
                    )}
                  </span>
                  <div className="flex flex-col leading-tight gap-0.5 min-w-0">
                    <span
                      className={`text-xs min-[420px]:text-[13px] sm:text-sm whitespace-nowrap ${
                        paymentOption === "full"
                          ? "text-white font-bold"
                          : "text-slate-400 font-semibold"
                      }`}
                    >
                      Full Pay
                    </span>
                    {exactSavings > 0 && (
                      <span className="text-[10px] min-[420px]:text-[11px] sm:text-xs text-slate-400 line-through decoration-red-400 decoration-[1.5px] font-semibold tabular-nums whitespace-nowrap">
                        {inr(fullPayTotalWithTaxes + exactSavings)}
                      </span>
                    )}
                    <span
                      className={`text-sm min-[420px]:text-[15px] sm:text-lg font-black tabular-nums whitespace-nowrap ${
                        paymentOption === "full" ? "text-white" : "text-slate-200"
                      }`}
                    >
                      {inr(fullPayTotalWithTaxes)}
                    </span>
                  </div>
                </label>
              </div>

              {/* Right: Info Button & PAY NOW CTA */}
              <div className="flex items-center gap-1.5 min-[420px]:gap-2.5 sm:gap-3 py-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowMobileFareInfo(true)}
                  aria-label="View fare summary"
                  className="p-1.5 text-slate-300 hover:text-amber-400 active:scale-95 transition cursor-pointer"
                >
                  <Info className="w-[22px] h-[22px] sm:w-6 sm:h-6" />
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || !agreedToTerms}
                  title={!agreedToTerms ? "Please accept Terms & Conditions and Privacy Policy" : undefined}
                  className="min-w-[112px] min-[420px]:min-w-[130px] sm:min-w-[170px] md:min-w-[200px] px-4 min-[420px]:px-5 sm:px-7 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-slate-950 font-black text-[13px] min-[420px]:text-[15px] sm:text-base uppercase tracking-wider shadow-md shadow-amber-400/25 border border-amber-300 active:scale-95 transition whitespace-nowrap flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                      <span>Wait...</span>
                    </>
                  ) : (
                    <span>PAY NOW</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </form>
      </main>

      {/* ==================================================================== */}
      {/* MOBILE FARE INFO BOTTOM SHEET                                        */}
      {/* ==================================================================== */}
      {showMobileFareInfo && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex items-end bg-slate-950/65 backdrop-blur-xs animate-in fade-in duration-150"
          onClick={() => setShowMobileFareInfo(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Fare summary"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full bg-white rounded-t-3xl p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl space-y-3.5 animate-in slide-in-from-bottom duration-200"
          >
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
              <h3 className="text-sm font-black uppercase tracking-wide text-slate-900">
                Fare Summary
              </h3>
              <button
                type="button"
                onClick={() => setShowMobileFareInfo(false)}
                aria-label="Close fare summary"
                className="p-1.5 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {exactSavings > 0 && (
              <div className="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>{inr(exactSavings)} instant discount applied</span>
              </div>
            )}

            <div className="space-y-2 text-xs">
              <div className="flex justify-between font-semibold text-slate-700">
                <span>Base Trip Fare ({includedKms} km)</span>
                <span className="text-slate-900 font-bold">{inr(baseFare)}</span>
              </div>

              {addonsTotal > 0 && (
                <div className="flex justify-between font-semibold text-slate-700">
                  <span>Selected Add-ons</span>
                  <span className="text-slate-900 font-bold">+{inr(addonsTotal)}</span>
                </div>
              )}

              <div className="pt-2.5 border-t border-slate-200 flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-slate-700">
                  Total Fare
                </span>
                <div className="flex flex-col items-end leading-tight">
                  {exactSavings > 0 && (
                    <span className="text-[11px] text-slate-400 line-through decoration-red-500 decoration-[1.5px] font-semibold">
                      {inr(finalTotal + exactSavings)}
                    </span>
                  )}
                  <span className="text-lg font-black text-slate-950">{inr(finalTotal)}</span>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200/80 rounded-xl p-3 space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-[#0b1f38]">
                  <span>
                    Pay Now ({paymentOption === "part" ? "Part Pay" : "Full Pay"})
                  </span>
                  <span className="font-black">{inr(cashfreePayableAmount)}</span>
                </div>
                {paymentOption === "part" && (
                  <div className="flex justify-between text-[11px] font-semibold text-slate-600">
                    <span>Balance to Driver</span>
                    <span className="font-bold text-slate-900">
                      {inr(Math.max(0, finalTotal - partPayAmount))}
                    </span>
                  </div>
                )}
              </div>

              {!agreedToTerms && (
                <p className="text-[11px] text-amber-700 font-semibold">
                  Please check the Terms &amp; Conditions box in Fare Breakup before paying.
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowMobileFareInfo(false)}
              className="w-full py-2.5 rounded-xl bg-[#0b1f38] text-white font-bold text-xs uppercase tracking-wider active:scale-95 transition cursor-pointer"
            >
              Got it
            </button>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* BOOKING CONFIRMATION SUCCESS MODAL                                   */}
      {/* ==================================================================== */}
      {isSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 text-center shadow-2xl ring-1 ring-slate-200/90 space-y-5 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
            </div>

            <div>
              <div className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-black uppercase tracking-wider border border-emerald-200 mb-2">
                Booking Confirmed
              </div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                Your Cab is Booked!
              </h2>
              <p className="text-xs text-slate-500 mt-1 font-mono font-bold">
                Booking ID: <span className="text-slate-900">{bookingId}</span>
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-4 text-left border border-slate-200/80 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Route:</span>
                <span className="font-bold text-slate-900">{fromCity} → {toCity}</span>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>Cab:</span>
                <div className="flex items-center gap-2">
                  <img src={selectedCarImage} alt={cabName} className="w-9 h-6 object-contain" />
                  <span className="font-bold text-slate-900">{cabName} ({cabCategory})</span>
                </div>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Mobile Number:</span>
                <span className="font-bold text-slate-900">+91 {mobileNumber.slice(-10)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Departure:</span>
                <span className="font-bold text-slate-900">{pickupDate} at {pickupTime}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Pickup At:</span>
                <span className="font-bold text-slate-900 truncate max-w-[200px]">{pickupAddress}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Amount Paid:</span>
                <span className="font-bold text-emerald-600">{inr(cashfreePayableAmount)}</span>
              </div>
              {paymentOption === "part" && (
                <div className="flex justify-between text-slate-600 pt-1 border-t border-slate-200">
                  <span>Balance (Cash/UPI to Driver):</span>
                  <span className="font-black text-amber-600">{inr(Math.max(0, finalTotal - partPayAmount))}</span>
                </div>
              )}
            </div>

            <div className="text-xs text-slate-500 bg-amber-50 p-3 rounded-xl border border-amber-200/80 text-left">
              Chauffeur details &amp; car number will be SMSed &amp; WhatsApped to <strong>+91 {mobileNumber.slice(-10)}</strong> 2 hours prior to departure.
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href="/fleet"
                className="flex-1 py-3 px-4 rounded-xl border border-slate-300 font-bold text-xs text-slate-700 hover:bg-slate-50 transition text-center"
              >
                Book Another Cab
              </Link>
              <Link
                href="/"
                className="flex-1 py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs uppercase tracking-wider shadow-md shadow-amber-400/20 border border-amber-300 transition text-center"
              >
                Go to Homepage
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Instant Discount Savings Popup */}
      {showDiscountPopup && exactSavings > 0 && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setShowDiscountPopup(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[290px] sm:max-w-[310px] bg-white rounded-2xl shadow-2xl px-5 pt-8 pb-4 text-center animate-in zoom-in-95 duration-200 overflow-visible"
          >
            <style>{`
              @keyframes bbCrackerBurst {
                0% {
                  opacity: 1;
                  transform: translate(-50%, -50%) scale(0.35) rotate(0deg);
                }
                65% {
                  opacity: 1;
                }
                100% {
                  opacity: 0;
                  transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(1.15) rotate(var(--rot));
                }
              }
              @keyframes bbPopperRing {
                0% {
                  opacity: 0.9;
                  transform: translate(-50%, -50%) scale(0.4);
                }
                100% {
                  opacity: 0;
                  transform: translate(-50%, -50%) scale(3);
                }
              }
            `}</style>

            {/* Triple Cracker Burst Particles (radiating outward on popup open) */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden z-[1001]" aria-hidden="true">
              <span
                className="absolute left-1/2 top-1/2 w-16 h-16 rounded-full border-2 border-amber-400"
                style={{ animation: "bbPopperRing 750ms cubic-bezier(0.16, 1, 0.3, 1) forwards" }}
              />
              <span
                className="absolute left-1/2 top-1/2 w-16 h-16 rounded-full border-2 border-emerald-400"
                style={{ animation: "bbPopperRing 850ms cubic-bezier(0.16, 1, 0.3, 1) 140ms forwards" }}
              />
              <span
                className="absolute left-1/2 top-1/2 w-16 h-16 rounded-full border-2 border-pink-400"
                style={{ animation: "bbPopperRing 950ms cubic-bezier(0.16, 1, 0.3, 1) 280ms forwards" }}
              />
              {[
                // ── Wave 1: core burst ──────────────────────────────────────────
                { tx: "-180px", ty: "-190px", rot: "240deg", bg: "#FBBF24", w: "11px", h: "5px", delay: "0ms" },
                { tx: "185px", ty: "-185px", rot: "-220deg", bg: "#10B981", w: "11px", h: "5px", delay: "15ms" },
                { tx: "-220px", ty: "-80px", rot: "180deg", bg: "#EC4899", w: "9px", h: "9px", delay: "30ms" },
                { tx: "225px", ty: "-75px", rot: "-190deg", bg: "#3B82F6", w: "11px", h: "5px", delay: "25ms" },
                { tx: "-95px", ty: "-230px", rot: "310deg", bg: "#EF4444", w: "10px", h: "5px", delay: "10ms" },
                { tx: "100px", ty: "-225px", rot: "-280deg", bg: "#F59E0B", w: "9px", h: "9px", delay: "20ms" },
                { tx: "0px", ty: "-245px", rot: "200deg", bg: "#8B5CF6", w: "11px", h: "5px", delay: "15ms" },
                { tx: "-235px", ty: "25px", rot: "260deg", bg: "#22C55E", w: "11px", h: "5px", delay: "40ms" },
                { tx: "235px", ty: "30px", rot: "-250deg", bg: "#F43F5E", w: "9px", h: "9px", delay: "35ms" },
                { tx: "-195px", ty: "145px", rot: "210deg", bg: "#0EA5E9", w: "11px", h: "5px", delay: "50ms" },
                { tx: "200px", ty: "140px", rot: "-230deg", bg: "#FBBF24", w: "11px", h: "5px", delay: "45ms" },
                { tx: "-115px", ty: "215px", rot: "290deg", bg: "#EC4899", w: "9px", h: "9px", delay: "60ms" },
                { tx: "120px", ty: "210px", rot: "-270deg", bg: "#10B981", w: "11px", h: "5px", delay: "55ms" },
                { tx: "-45px", ty: "-180px", rot: "160deg", bg: "#38BDF8", w: "8px", h: "8px", delay: "30ms" },
                { tx: "50px", ty: "-175px", rot: "-150deg", bg: "#FB7185", w: "10px", h: "4px", delay: "30ms" },
                { tx: "-145px", ty: "-135px", rot: "330deg", bg: "#A855F7", w: "9px", h: "4px", delay: "20ms" },
                { tx: "150px", ty: "-130px", rot: "-320deg", bg: "#F59E0B", w: "9px", h: "4px", delay: "20ms" },
                { tx: "-155px", ty: "85px", rot: "225deg", bg: "#FBBF24", w: "8px", h: "8px", delay: "45ms" },
                { tx: "158px", ty: "90px", rot: "-235deg", bg: "#34D399", w: "10px", h: "4px", delay: "45ms" },
                { tx: "0px", ty: "235px", rot: "215deg", bg: "#3B82F6", w: "11px", h: "5px", delay: "65ms" },

                // ── Wave 2: wide second burst ───────────────────────────────────
                { tx: "-250px", ty: "-130px", rot: "360deg", bg: "#F59E0B", w: "10px", h: "5px", delay: "140ms" },
                { tx: "255px", ty: "-125px", rot: "-340deg", bg: "#EC4899", w: "10px", h: "5px", delay: "145ms" },
                { tx: "-240px", ty: "105px", rot: "280deg", bg: "#10B981", w: "9px", h: "9px", delay: "155ms" },
                { tx: "245px", ty: "110px", rot: "-290deg", bg: "#8B5CF6", w: "10px", h: "5px", delay: "150ms" },
                { tx: "-140px", ty: "-240px", rot: "390deg", bg: "#38BDF8", w: "9px", h: "4px", delay: "130ms" },
                { tx: "145px", ty: "-235px", rot: "-380deg", bg: "#EF4444", w: "9px", h: "4px", delay: "135ms" },
                { tx: "-65px", ty: "230px", rot: "310deg", bg: "#FBBF24", w: "8px", h: "8px", delay: "160ms" },
                { tx: "70px", ty: "225px", rot: "-300deg", bg: "#22C55E", w: "10px", h: "5px", delay: "165ms" },
                { tx: "-190px", ty: "-15px", rot: "250deg", bg: "#F43F5E", w: "9px", h: "4px", delay: "170ms" },
                { tx: "195px", ty: "-10px", rot: "-240deg", bg: "#0EA5E9", w: "9px", h: "4px", delay: "175ms" },
                { tx: "-90px", ty: "-120px", rot: "195deg", bg: "#FDE047", w: "7px", h: "7px", delay: "120ms" },
                { tx: "95px", ty: "-115px", rot: "-195deg", bg: "#4ADE80", w: "7px", h: "7px", delay: "125ms" },

                // ── Wave 3: extended spread ─────────────────────────────────────
                { tx: "-290px", ty: "-40px", rot: "300deg", bg: "#F472B6", w: "10px", h: "4px", delay: "200ms" },
                { tx: "292px", ty: "-35px", rot: "-310deg", bg: "#FCD34D", w: "10px", h: "4px", delay: "205ms" },
                { tx: "-275px", ty: "175px", rot: "240deg", bg: "#60A5FA", w: "9px", h: "5px", delay: "215ms" },
                { tx: "280px", ty: "170px", rot: "-245deg", bg: "#F87171", w: "9px", h: "5px", delay: "210ms" },
                { tx: "-200px", ty: "-195px", rot: "420deg", bg: "#A78BFA", w: "8px", h: "8px", delay: "190ms" },
                { tx: "205px", ty: "-190px", rot: "-410deg", bg: "#2DD4BF", w: "10px", h: "4px", delay: "195ms" },
                { tx: "-25px", ty: "-285px", rot: "350deg", bg: "#FB923C", w: "9px", h: "4px", delay: "185ms" },
                { tx: "30px", ty: "-280px", rot: "-355deg", bg: "#E879F9", w: "9px", h: "4px", delay: "188ms" },
                { tx: "-25px", ty: "275px", rot: "320deg", bg: "#86EFAC", w: "10px", h: "5px", delay: "225ms" },
                { tx: "35px", ty: "270px", rot: "-325deg", bg: "#FDBA74", w: "9px", h: "5px", delay: "220ms" },
                { tx: "-135px", ty: "250px", rot: "265deg", bg: "#FDE68A", w: "8px", h: "4px", delay: "235ms" },
                { tx: "140px", ty: "245px", rot: "-270deg", bg: "#C4B5FD", w: "8px", h: "4px", delay: "230ms" },

                // ── Wave 4: high sprinkle & fine confetti dots ──────────────────
                { tx: "-70px", ty: "-205px", rot: "140deg", bg: "#FFFFFF", w: "6px", h: "6px", delay: "95ms" },
                { tx: "75px", ty: "-200px", rot: "-145deg", bg: "#FEF3C7", w: "6px", h: "6px", delay: "100ms" },
                { tx: "-160px", ty: "-175px", rot: "500deg", bg: "#FDE047", w: "6px", h: "6px", delay: "105ms" },
                { tx: "165px", ty: "-170px", rot: "-490deg", bg: "#BBF7D0", w: "6px", h: "6px", delay: "110ms" },
                { tx: "-215px", ty: "70px", rot: "380deg", bg: "#FBCFE8", w: "7px", h: "3px", delay: "115ms" },
                { tx: "220px", ty: "75px", rot: "-390deg", bg: "#BAE6FD", w: "7px", h: "3px", delay: "120ms" },
                { tx: "-105px", ty: "150px", rot: "155deg", bg: "#FCA5A5", w: "7px", h: "3px", delay: "250ms" },
                { tx: "110px", ty: "145px", rot: "-160deg", bg: "#F9A8D4", w: "7px", h: "3px", delay: "255ms" },
                { tx: "-45px", ty: "-250px", rot: "440deg", bg: "#5EEAD4", w: "7px", h: "3px", delay: "150ms" },
                { tx: "50px", ty: "-245px", rot: "-450deg", bg: "#FCA5A5", w: "7px", h: "3px", delay: "155ms" },
                { tx: "-260px", ty: "-90px", rot: "340deg", bg: "#FDE68A", w: "8px", h: "3px", delay: "260ms" },
                { tx: "265px", ty: "-85px", rot: "-350deg", bg: "#A7F3D0", w: "8px", h: "3px", delay: "265ms" },
                { tx: "-255px", ty: "150px", rot: "410deg", bg: "#DDD6FE", w: "7px", h: "7px", delay: "270ms" },
                { tx: "260px", ty: "155px", rot: "-420deg", bg: "#FED7AA", w: "7px", h: "7px", delay: "275ms" },
                { tx: "-10px", ty: "260px", rot: "190deg", bg: "#FFFFFF", w: "6px", h: "6px", delay: "280ms" },
                { tx: "15px", ty: "258px", rot: "-200deg", bg: "#FEF08A", w: "6px", h: "6px", delay: "285ms" },
                { tx: "-120px", ty: "-260px", rot: "470deg", bg: "#93C5FD", w: "8px", h: "3px", delay: "240ms" },
                { tx: "125px", ty: "-255px", rot: "-480deg", bg: "#FDBA74", w: "8px", h: "3px", delay: "245ms" },
                { tx: "-300px", ty: "70px", rot: "330deg", bg: "#F472B6", w: "8px", h: "4px", delay: "300ms" },
                { tx: "303px", ty: "65px", rot: "-335deg", bg: "#34D399", w: "8px", h: "4px", delay: "305ms" },
                { tx: "-175px", ty: "220px", rot: "230deg", bg: "#FBBF24", w: "7px", h: "7px", delay: "310ms" },
                { tx: "180px", ty: "215px", rot: "-235deg", bg: "#60A5FA", w: "7px", h: "7px", delay: "315ms" },

                // ── Wave 5: trailing glitter spray ──────────────────────────────
                { tx: "-330px", ty: "-15px", rot: "520deg", bg: "#F9A8D4", w: "6px", h: "3px", delay: "340ms" },
                { tx: "332px", ty: "-10px", rot: "-530deg", bg: "#FDE047", w: "6px", h: "3px", delay: "345ms" },
                { tx: "-305px", ty: "-160px", rot: "460deg", bg: "#A5B4FC", w: "7px", h: "3px", delay: "330ms" },
                { tx: "308px", ty: "-155px", rot: "-470deg", bg: "#86EFAC", w: "7px", h: "3px", delay: "335ms" },
                { tx: "-305px", ty: "215px", rot: "395deg", bg: "#FDBA74", w: "7px", h: "3px", delay: "355ms" },
                { tx: "308px", ty: "210px", rot: "-405deg", bg: "#F0ABFC", w: "7px", h: "3px", delay: "360ms" },
                { tx: "-85px", ty: "-310px", rot: "550deg", bg: "#67E8F9", w: "6px", h: "6px", delay: "350ms" },
                { tx: "90px", ty: "-305px", rot: "-560deg", bg: "#FDE047", w: "6px", h: "6px", delay: "355ms" },
                { tx: "-85px", ty: "300px", rot: "430deg", bg: "#FCA5A5", w: "6px", h: "6px", delay: "370ms" },
                { tx: "90px", ty: "295px", rot: "-440deg", bg: "#A7F3D0", w: "6px", h: "6px", delay: "375ms" },
                { tx: "-230px", ty: "-230px", rot: "610deg", bg: "#FBBF24", w: "6px", h: "3px", delay: "365ms" },
                { tx: "235px", ty: "-225px", rot: "-620deg", bg: "#FB7185", w: "6px", h: "3px", delay: "368ms" },
                { tx: "-230px", ty: "250px", rot: "505deg", bg: "#38BDF8", w: "6px", h: "3px", delay: "385ms" },
                { tx: "235px", ty: "245px", rot: "-515deg", bg: "#4ADE80", w: "6px", h: "3px", delay: "390ms" },
                { tx: "-10px", ty: "-330px", rot: "575deg", bg: "#E879F9", w: "5px", h: "5px", delay: "395ms" },
                { tx: "15px", ty: "325px", rot: "455deg", bg: "#FDE68A", w: "5px", h: "5px", delay: "400ms" },
              ].map((p, idx) => (
                <span
                  key={idx}
                  className="absolute left-1/2 top-1/2 rounded-xs"
                  style={
                    {
                      width: p.w,
                      height: p.h,
                      backgroundColor: p.bg,
                      "--tx": p.tx,
                      "--ty": p.ty,
                      "--rot": p.rot,
                      animation: `bbCrackerBurst 1150ms cubic-bezier(0.16, 1, 0.3, 1) ${p.delay} forwards`,
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>

            {/* Floating Party Popper Icon */}
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white shadow-lg border border-slate-100 flex items-center justify-center">
              <svg viewBox="0 0 64 64" className="w-8 h-8" aria-hidden="true">
                <path d="M14 50 L24 22 L42 40 Z" fill="#FBBF24" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
                <path d="M21 31 L33 43" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
                <path d="M18 39 L26 47" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
                <path d="M38 14 C40 19, 44 20, 48 16" fill="none" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
                <path d="M44 26 C49 25, 52 28, 54 24" fill="none" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
                <path d="M30 12 L32 18" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
                <circle cx="50" cy="12" r="2.5" fill="#F59E0B" />
                <circle cx="54" cy="34" r="2.5" fill="#EC4899" />
                <circle cx="24" cy="13" r="2" fill="#10B981" />
              </svg>
            </div>

            {/* Subtle Confetti Accents */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl" aria-hidden="true">
              <span className="absolute top-9 left-5 w-2 h-1 rounded-xs bg-pink-500 rotate-45" />
              <span className="absolute top-11 right-5 w-2 h-1 rounded-xs bg-amber-400 -rotate-12" />
              <span className="absolute bottom-16 left-4 w-2 h-1 rounded-xs bg-emerald-400 rotate-12" />
              <span className="absolute bottom-14 right-5 w-2 h-1 rounded-xs bg-sky-500 -rotate-45" />
            </div>

            {/* Dashed Green Pill Badge */}
            <div className="relative inline-flex items-center px-3 py-0.5 rounded-full bg-emerald-50 border border-dashed border-emerald-600/70 text-emerald-700 text-[10px] font-black uppercase tracking-wider">
              INSTANT DISCOUNT APPLIED
            </div>

            {/* Big Savings Amount */}
            <div className="relative mt-2.5 text-3xl sm:text-[36px] leading-none font-black text-slate-900 tracking-tight tabular-nums">
              {inr(animatedSavings)}
            </div>
            <div className="relative text-xs font-bold text-emerald-700 mt-1">
              saved on this booking
            </div>

            {/* Ticket-Style Notched Divider */}
            <div className="relative my-3 flex items-center">
              <span className="-ml-7 w-4 h-4 rounded-full bg-slate-950/65 shrink-0" />
              <div className="flex-1 border-t border-dashed border-slate-300 mx-2" />
              <span className="-mr-7 w-4 h-4 rounded-full bg-slate-950/65 shrink-0" />
            </div>

            {/* Updated Fare */}
            <div className="relative text-xs text-slate-500 font-medium">
              Updated fare{" "}
              <strong className="text-slate-950 font-black text-sm ml-1">
                {inr(baseFare)}
              </strong>
            </div>

            {/* Green Okay Button */}
            <button
              type="button"
              onClick={() => setShowDiscountPopup(false)}
              className="relative mt-3.5 w-full py-2.5 rounded-xl bg-[#15803d] hover:bg-[#166534] text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-700/25 transition active:scale-95 cursor-pointer"
            >
              Okay
            </button>
          </div>
        </div>
      )}

      {/* Global My Bookings Drawer */}
      <MyBookingsDrawer
        isOpen={isMyBookingsOpen}
        onClose={() => setIsMyBookingsOpen(false)}
      />
    </div>
  );
};