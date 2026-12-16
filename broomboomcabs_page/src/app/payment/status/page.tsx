"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  XCircle,
  Copy,
  Check,
  ArrowRight,
  RotateCw,
  MessageCircle,
  CheckCircle,
  X,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MyBookingsDrawer } from "@/components/MyBookingsDrawer";
import { api, CashfreeStatusResponse } from "@/services/api";
import { triggerCashfreePayment } from "@/utils/cashfree";

function PaymentStatusContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const queryBookingId = searchParams.get("bookingId") || searchParams.get("booking_id") || "";
  const queryOrderId = searchParams.get("order_id") || "";

  const [bookingId, setBookingId] = useState(queryBookingId);
  const [loading, setLoading] = useState(true);
  const [retryingPayment, setRetryingPayment] = useState(false);
  const [statusData, setStatusData] = useState<CashfreeStatusResponse | null>(null);
  const [localBooking, setLocalBooking] = useState<any>(null);
  const [copied, setCopied] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isMyBookingsOpen, setIsMyBookingsOpen] = useState(false);
  const [computedDistanceKm, setComputedDistanceKm] = useState<number>(0);

  // If bookingId wasn't passed directly, try finding the latest pending booking in localStorage
  useEffect(() => {
    if (!bookingId && typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("broomboom_user_bookings");
        if (stored) {
          const list = JSON.parse(stored);
          if (Array.isArray(list) && list.length > 0) {
            setBookingId(list[0].bookingId);
          }
        }
      } catch {}
    }
  }, [bookingId]);

  // Load local booking data for fallback preview details
  useEffect(() => {
    if (typeof window !== "undefined" && bookingId) {
      try {
        const stored = localStorage.getItem("broomboom_user_bookings");
        if (stored) {
          const list = JSON.parse(stored);
          const match = list.find((b: any) => b.bookingId === bookingId);
          if (match) setLocalBooking(match);
        }
      } catch {}
    }
  }, [bookingId]);

  const verifyPayment = async (targetId: string) => {
    if (!targetId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setErrorMessage(null);

    try {
      const res = await api.checkPaymentStatus(targetId);
      setStatusData(res);

      // If backend confirms payment is successful, update localStorage status
      if (res.paymentStatus === "SUCCESS" && typeof window !== "undefined") {
        try {
          const stored = localStorage.getItem("broomboom_user_bookings");
          if (stored) {
            const list = JSON.parse(stored);
            const updated = list.map((b: any) => {
              if (b.bookingId === targetId) {
                return {
                  ...b,
                  status: "CONFIRMED",
                  amountPaid: res.paidAmount || b.amountPaid,
                  remainingAmount: res.dueFare !== undefined ? res.dueFare : b.remainingAmount,
                  paymentMode: res.paymentMethod ? `Paid via ${res.paymentMethod}` : b.paymentMode,
                };
              }
              return b;
            });
            localStorage.setItem("broomboom_user_bookings", JSON.stringify(updated));
            const updatedMatch = updated.find((b: any) => b.bookingId === targetId);
            if (updatedMatch) setLocalBooking(updatedMatch);
          }
        } catch {}
      }
    } catch (err: any) {
      console.warn("Status verification notice:", err);
      setErrorMessage(err?.message || "Could not reach payment verification server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (bookingId) {
      verifyPayment(bookingId);
    } else {
      setLoading(false);
    }
  }, [bookingId]);

  const handleCopyId = () => {
    if (bookingId) {
      navigator.clipboard.writeText(bookingId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleRetryPayment = async () => {
    if (!bookingId) return;
    setRetryingPayment(true);
    try {
      const returnUrl = `${window.location.origin}/payment/status?bookingId=${bookingId}&order_id={order_id}`;
      const order = await api.createCashfreeOrder({
        bookingId,
        returnUrl,
      });

      if (order?.paymentSessionId) {
        await triggerCashfreePayment({
          paymentSessionId: order.paymentSessionId,
          environment: order.environment || "sandbox",
          redirectTarget: "_self",
        });
      } else {
        alert("Could not generate a new Cashfree checkout session. Please check backend connection.");
        setRetryingPayment(false);
      }
    } catch (err: any) {
      alert(`Retry payment error: ${err?.message || "Something went wrong"}`);
      setRetryingPayment(false);
    }
  };

  const isSuccess =
    statusData?.paymentStatus === "SUCCESS" ||
    localBooking?.status === "CONFIRMED";

  const isPending =
    statusData?.paymentStatus === "PENDING" ||
    (!statusData && !errorMessage);

  const displayBooking = statusData?.booking || localBooking;
  const fare = statusData?.fare || displayBooking?.totalAmount || displayBooking?.fare || 0;
  const paid = statusData?.paidAmount || displayBooking?.amountPaid || displayBooking?.advance || 0;
  const due =
    statusData?.dueFare !== undefined
      ? statusData.dueFare
      : displayBooking?.remainingAmount !== undefined
      ? displayBooking.remainingAmount
      : Math.max(0, fare - paid);

  const tripTypeRaw = String(
    displayBooking?.serviceType ||
      displayBooking?.tripType ||
      displayBooking?.searchDetails?.tripType ||
      displayBooking?.wayType ||
      "Outstation One-Way"
  );
  const tripLower = tripTypeRaw.toLowerCase();
  const isAirportTrip = tripLower.includes("airport");
  const isRentalTrip = tripLower.includes("hourly") || tripLower.includes("rental");
  const isRoundTrip = tripLower.includes("round");

  const resolvedKmsNum = (() => {
    const candidates = [
      statusData?.booking?.distance,
      (statusData?.booking as any)?.distanceKm,
      (statusData?.booking as any)?.includedKms,
      (statusData?.booking as any)?.searchDetails?.distance,
      (statusData?.booking as any)?.searchDetails?.oneWayDistance,
      (statusData?.booking as any)?.searchDetails?.includedKms,
      localBooking?.distance,
      localBooking?.distanceKm,
      localBooking?.includedKms,
      localBooking?.searchDetails?.distance,
      localBooking?.searchDetails?.oneWayDistance,
      localBooking?.searchDetails?.includedKms,
    ];
    for (const rawDist of candidates) {
      if (typeof rawDist === "number" && rawDist > 0) return rawDist;
      if (typeof rawDist === "string") {
        const parsed = parseFloat(rawDist.replace(/[^0-9.]/g, ""));
        if (Number.isFinite(parsed) && parsed > 0) return parsed;
      }
    }
    if (typeof window !== "undefined") {
      try {
        const fleetRaw = localStorage.getItem("broomboom_fleet_search_state");
        if (fleetRaw) {
          const fleet = JSON.parse(fleetRaw);
          const fleetDist = Number(fleet?.backendRoute?.distance);
          if (Number.isFinite(fleetDist) && fleetDist > 0) return fleetDist;
        }
      } catch {}
    }
    return isAirportTrip ? 15 : isRentalTrip ? 80 : computedDistanceKm > 0 ? computedDistanceKm : 0;
  })();

  // If booking record didn't include distance, compute exact route distance from pickup/drop
  useEffect(() => {
    if (resolvedKmsNum > 0 || !displayBooking || isAirportTrip || isRentalTrip) return;

    const fromLoc = displayBooking?.fromCity || displayBooking?.pickupAddress || "";
    const toLoc = displayBooking?.toCity || displayBooking?.dropAddress || "";
    const pLat = displayBooking?.pickupLat ? Number(displayBooking.pickupLat) : undefined;
    const pLng = displayBooking?.pickupLng ? Number(displayBooking.pickupLng) : undefined;
    const dLat = displayBooking?.dropLat ? Number(displayBooking.dropLat) : undefined;
    const dLng = displayBooking?.dropLng ? Number(displayBooking.dropLng) : undefined;

    if ((!fromLoc || !toLoc) && (!pLat || !pLng || !dLat || !dLng)) return;

    let cancelled = false;
    api
      .calculateDistance({
        from: fromLoc,
        to: toLoc,
        pickupLat: pLat,
        pickupLng: pLng,
        dropLat: dLat,
        dropLng: dLng,
      })
      .then((res) => {
        if (!cancelled && res && res.distance > 0) {
          const dist = isRoundTrip ? Math.round(res.distance * 2) : res.distance;
          setComputedDistanceKm(dist);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [displayBooking, resolvedKmsNum, isAirportTrip, isRentalTrip, isRoundTrip]);

  const rawDistanceText =
    statusData?.booking?.distance || localBooking?.distance || "";
  const distanceDisplay =
    typeof rawDistanceText === "string" && rawDistanceText.trim()
      ? rawDistanceText.trim()
      : resolvedKmsNum > 0
      ? `${resolvedKmsNum.toLocaleString("en-IN")} km`
      : "—";

  const kmsText = resolvedKmsNum > 0 ? resolvedKmsNum.toLocaleString("en-IN") : "Included";
  const extraKmRateText = displayBooking?.extraKm || "₹15/km";
  const extraHourRateText = displayBooking?.extraHour || "₹150/hr";
  const waitingText =
    displayBooking?.waitingCharges ||
    `First 60 mins complimentary; ${extraHourRateText} applies thereafter`;
  const nightText =
    displayBooking?.nightAllowance ||
    "Applicable only if journey continues between 11:00 PM - 6:00 AM";

  const categoryInclusions = isAirportTrip
    ? [
        {
          title: `${kmsText} Kms`,
          desc: `${extraKmRateText} applies in distance`,
        },
        {
          title: "Complimentary Airport Waiting",
          desc: "Up to 60 minutes free waiting time at the airport terminal",
        },
        {
          title: "Driver Allowance & Luggage Help",
          desc: "Driver day driving allowance is included",
        },
        {
          title: "Clean AC Vehicle & Fuel",
          desc: "Pre-sanitized air-conditioned cab and all fuel expenses included",
        },
      ]
    : isRentalTrip
    ? [
        {
          title: `Package: ${
            displayBooking?.rentalPackage ||
            displayBooking?.hourlyPackage ||
            displayBooking?.searchDetails?.hourlyPackage ||
            `${kmsText} Kms`
          }`,
          desc: "Dedicated chauffeur & cab at your disposal within package limits",
        },
        {
          title: "Driver Allowance",
          desc: "Driver day driving allowance is included",
        },
        {
          title: "Clean AC Vehicle & Fuel",
          desc: "Air-conditioned cab with all fuel included within package kilometers",
        },
      ]
    : isRoundTrip
    ? [
        {
          title: `${kmsText} Kms Roundtrip`,
          desc: `${extraKmRateText} applies in distance for return trip`,
        },
        {
          title: "Driver Allowance",
          desc: "Driver day driving allowance is included",
        },
        {
          title: "Clean AC Vehicle & Fuel",
          desc: "Well-maintained sanitized AC cab with complete fuel charges included",
        },
      ]
    : [
        {
          title: `${kmsText} Kms One-way`,
          desc: `${extraKmRateText} applies in distance`,
        },
        {
          title: "Driver Allowance",
          desc: "Driver day driving allowance is included",
        },
        {
          title: "Clean AC Vehicle & Fuel",
          desc: "Sanitized air-conditioned cab with all fuel expenses included",
        },
      ];

  const extraKmDesc = isRentalTrip
    ? `${extraKmRateText} applicable beyond package distance (not included in price)`
    : resolvedKmsNum > 0
    ? `${extraKmRateText} applies beyond ${kmsText} included km (not included in price)`
    : `${extraKmRateText} applies beyond included package km (not included in price)`;

  const categoryExclusions = [
    ...(isAirportTrip
      ? [
          {
            title: "Airport Parking & Entry",
            desc: "Payable directly at airport pickup / terminal counter as per actual slip",
          },
          {
            title: "Toll Taxes",
            desc: "Highway toll charges payable directly at toll plazas (if any)",
          },
        ]
      : isRentalTrip
      ? [
          {
            title: "Toll & Parking Charges",
            desc: "Payable at actuals during the journey against official receipts",
          },
        ]
      : [
          {
            title: "Tolls & State Permit Taxes",
            desc: "Payable directly at toll plazas and interstate state-tax border counters at actuals",
          },
          {
            title: "Parking Fees",
            desc: "Destination and sightseeing spot parking to be paid as per actual slips",
          },
        ]),
    {
      title: "Extra Kilometers",
      desc: extraKmDesc,
    },
    ...(!isAirportTrip
      ? [
          {
            title: isRentalTrip ? "Extra Rental Hours" : "Extra Hours",
            desc: `${extraHourRateText} applies beyond scheduled trip duration (not included in price)`,
          },
        ]
      : []),
    {
      title: "Waiting Time",
      desc: waitingText,
    },
    {
      title: "Night Allowance",
      desc: nightText,
    },
  ];

  return (
    <div className="min-h-screen bg-[#edf2f7] text-slate-800 flex flex-col font-sans">
      <Navbar onMyBookingsClick={() => setIsMyBookingsOpen(true)} />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-8 sm:py-12">
        {loading ? (
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-slate-200 text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-amber-100 text-amber-600 flex items-center justify-center animate-spin">
              <RotateCw className="w-8 h-8" />
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Verifying Payment with Cashfree...
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
              Please wait while our backend connects with Cashfree to verify transaction status for Booking ID{" "}
              <strong className="text-slate-900 font-mono">{bookingId || "..."}</strong>.
            </p>
          </div>
        ) : isSuccess ? (
          /* ================= SUCCESS STATE ================= */
          <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-lg border border-slate-200/80 space-y-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="text-center space-y-3">
              <div className="relative w-20 h-20 mx-auto">
                <img
                  src="/logo.png"
                  alt="BroomBoom Cabs"
                  className="w-20 h-20 rounded-full object-contain shadow-md"
                />
                <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-emerald-500 text-white rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                  <CheckCircle2 className="w-4 h-4 stroke-[3]" />
                </div>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Thank you
              </h1>

              <p className="text-sm sm:text-base font-semibold text-slate-700 max-w-lg mx-auto leading-relaxed">
                Your Booking is Scheduled. Driver and vehicle Details will be shared 15-30 minutes prior to your pickup time
              </p>

              {bookingId && (
                <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-500 pt-1">
                  <span>Booking ID:</span>
                  <span className="font-mono font-bold text-slate-900 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200">
                    {bookingId}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyId}
                    className="p-1 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
                    title="Copy Booking ID"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              )}

              <div className="pt-2">
                <a
                  href={`https://wa.me/918100451970?text=${encodeURIComponent(
                    `Hi BroomBoom Cabs, my booking ${bookingId || ""} is scheduled. Please share updates.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-600/20 transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Contact WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Trip Details */}
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/80 space-y-4 text-xs sm:text-sm">
              <div className="text-xs font-black uppercase tracking-wider text-slate-500 pb-2 border-b border-slate-200">
                Trip Details
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wide">Trip Type</div>
                  <div className="font-bold text-slate-900 mt-0.5">
                    {displayBooking?.serviceType || displayBooking?.wayType || "Cab Booking"}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wide">Fare</div>
                  <div className="font-black text-slate-900 mt-0.5 flex flex-wrap items-center gap-2">
                    <span>₹{fare.toLocaleString("en-IN")}</span>
                    {paid > 0 && (due <= 0 || (fare > 0 && paid >= fare)) ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                        Full Paid
                      </span>
                    ) : paid > 0 && due > 0 ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
                        Advance Paid: ₹{paid.toLocaleString("en-IN")} • Due: ₹{due.toLocaleString("en-IN")}
                      </span>
                    ) : null}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wide">Car</div>
                  <div className="font-bold text-slate-900 mt-0.5">
                    {displayBooking?.vehicleCategory || displayBooking?.cabName || "—"}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wide">
                    {isRentalTrip ? "Package" : "Distance"}
                  </div>
                  <div className="font-bold text-slate-900 mt-0.5">
                    {isRentalTrip
                      ? displayBooking?.rentalPackage ||
                        displayBooking?.hourlyPackage ||
                        displayBooking?.searchDetails?.hourlyPackage ||
                        localBooking?.hourlyPackage ||
                        distanceDisplay
                      : distanceDisplay}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wide">Pickup</div>
                  <div className="font-bold text-slate-900 mt-0.5">
                    {displayBooking?.pickupAddress || displayBooking?.fromCity || "—"}
                  </div>
                </div>

                {!isRentalTrip && (
                  <div>
                    <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wide">Drop</div>
                    <div className="font-bold text-slate-900 mt-0.5">
                      {displayBooking?.dropAddress || displayBooking?.toCity || "—"}
                    </div>
                  </div>
                )}

                <div>
                  <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wide">Date</div>
                  <div className="font-bold text-slate-900 mt-0.5">
                    {displayBooking?.pickupDate || "—"}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wide">Time</div>
                  <div className="font-bold text-slate-900 mt-0.5">
                    {displayBooking?.pickupTime || "—"}
                  </div>
                </div>

                {isRoundTrip && (
                  <>
                    <div>
                      <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wide">Return Date</div>
                      <div className="font-bold text-slate-900 mt-0.5">
                        {displayBooking?.returnDate || displayBooking?.dropDate || localBooking?.dropDate || "—"}
                      </div>
                    </div>

                    {(displayBooking?.returnTime || displayBooking?.dropTime || localBooking?.dropTime) && (
                      <div>
                        <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wide">Return Time</div>
                        <div className="font-bold text-slate-900 mt-0.5">
                          {displayBooking?.returnTime || displayBooking?.dropTime || localBooking?.dropTime}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Inclusion & Exclusion */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="bg-emerald-50/60 rounded-2xl p-4 border border-emerald-200/80 space-y-3">
                <div className="text-xs font-black uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>Inclusion</span>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-700">
                  {categoryInclusions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                      <div>
                        <div className="font-bold text-slate-900">{item.title}</div>
                        <div className="text-[11px] text-slate-500 leading-snug">{item.desc}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-rose-50/60 rounded-2xl p-4 border border-rose-200/80 space-y-3">
                <div className="text-xs font-black uppercase tracking-wider text-rose-800 flex items-center gap-1.5">
                  <XCircle className="w-4 h-4 text-rose-600" />
                  <span>Exclusion</span>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-700">
                  {categoryExclusions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <X className="w-3.5 h-3.5 text-rose-500 mt-0.5 shrink-0" />
                      <div>
                        <div className="font-bold text-slate-900">{item.title}</div>
                        <div className="text-[11px] text-slate-500 leading-snug">{item.desc}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsMyBookingsOpen(true)}
                className="flex-1 py-3.5 px-4 rounded-xl border border-slate-300 font-bold text-xs sm:text-sm text-slate-800 hover:bg-slate-50 transition text-center cursor-pointer shadow-xs"
              >
                View My Bookings
              </button>

              <Link
                href="/"
                className="flex-1 py-3.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider transition text-center shadow-md shadow-amber-400/20 border border-amber-300"
              >
                Return Home
              </Link>
            </div>
          </div>
        ) : (
          /* ================= PENDING / FAILED / RETRY STATE ================= */
          <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-lg border border-slate-200/80 space-y-6 text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
              <Clock className="w-12 h-12 stroke-[2.5]" />
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-black uppercase tracking-wider border border-amber-200">
                <span>Payment Status: {statusData?.paymentStatus || "Pending Verification"}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Cashfree Payment Verification
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
                {errorMessage ||
                  "Your payment session was initiated. If you completed payment, click Refresh Status. If the transaction was not finished, you can retry checkout below."}
              </p>
              {bookingId && (
                <div className="text-xs text-slate-400 font-mono font-bold">
                  Booking ID: {bookingId}
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4 justify-center max-w-md mx-auto">
              <button
                type="button"
                onClick={() => verifyPayment(bookingId)}
                className="flex-1 py-3 px-4 rounded-xl border border-slate-300 font-bold text-xs sm:text-sm text-slate-700 hover:bg-slate-50 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCw className="w-4 h-4" />
                <span>Refresh Status</span>
              </button>

              <button
                type="button"
                onClick={handleRetryPayment}
                disabled={retryingPayment}
                className="flex-1 py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-md shadow-amber-400/20 border border-amber-300 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {retryingPayment ? (
                  <>
                    <RotateCw className="w-4 h-4 animate-spin" />
                    <span>Opening Gateway...</span>
                  </>
                ) : (
                  <>
                    <span>Retry Payment with Cashfree</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </main>

      <Footer />

      {/* Global My Bookings Drawer */}
      <MyBookingsDrawer
        isOpen={isMyBookingsOpen}
        onClose={() => setIsMyBookingsOpen(false)}
      />
    </div>
  );
}

export default function PaymentStatusPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#edf2f7] flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-amber-400 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <PaymentStatusContent />
    </Suspense>
  );
}

