"use client";

import React, { useRef, useEffect, useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

interface ReviewItem {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  comment: string;
  timeAgo: string;
}

export const Testimonials: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Pause auto-scroll while the user is hovering / interacting
  const isHoveredRef = useRef(false);
  const pauseUntilRef = useRef(0);

  // Track which long reviews are expanded
  const [expandedReviews, setExpandedReviews] = useState<Record<string, boolean>>(
    {}
  );

  const reviews: ReviewItem[] = [
    {
      id: "rev-1",
      name: "Yogesh Vats",
      avatar:
        "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      comment:
        "I have used BroomBoom Cabs many times for personal and business trips. Cars are always clean, drivers are professional, and the service is consistently dependable and safe.",
      timeAgo: "1 week ago",
    },
    {
      id: "rev-2",
      name: "Neelakantan Kushal",
      avatar:
        "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      comment:
        "BroomBoom Cabs is simple, quick, and reliable. The app has a clean design, matches drivers accurately, and ensures safe, hygienic rides. Perfect choice for daily travelers.",
      timeAgo: "3 months ago",
    },
    {
      id: "rev-3",
      name: "Aftab",
      avatar:
        "https://images.unsplash.com/photo-1618077360395-f3068be8e001?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      comment:
        "The service was excellent—driver arrived on time, the cab was clean, and the entire trip was very smooth. I highly recommend BroomBoom Cabs for anyone looking for reliability.",
      timeAgo: "2 months ago",
    },
    {
      id: "rev-4",
      name: "Priyanka Sen",
      avatar:
        "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      comment:
        "Booked an airport cab in Kolkata at 4 AM. Chauffeur arrived 10 mins early, helped with our heavy luggage, and the vehicle was spotless. Completely stress-free journey!",
      timeAgo: "2 weeks ago",
    },
    {
      id: "rev-5",
      name: "Rohit Deshmukh",
      avatar:
        "https://images.unsplash.com/photo-1615109398623-88346a601842?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      comment:
        "Took an outstation round-trip from Mumbai to Pune. Zero surge pricing, very courteous chauffeur, and smooth highway ride. BroomBoom is now my go-to cab service!",
      timeAgo: "1 month ago",
    },
    {
      id: "rev-6",
      name: "Ananya Sharma",
      avatar:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      comment:
        "Used BroomBoom hourly rental for full-day client meetings in Delhi NCR. Having the same cab and polite driver on standby saved me so much hassle. 10/10 experience.",
      timeAgo: "3 weeks ago",
    },
    {
      id: "rev-7",
      name: "Shanker V R",
      avatar:
        "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      comment:
        "Excellent service, clean vehicle & a very well behaved Driver. Will surely recommend to our friends & relatives.",
      timeAgo: "5 days ago",
    },
    {
      id: "rev-8",
      name: "Saurav Chakraborty",
      avatar:
        "https://images.unsplash.com/photo-1583195764036-6dc248ac07d9?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      comment:
        "The service provided was truly excellent, and the driver assigned to us, Mr. Sabir Molla, was not only a highly skilled chauffeur but also remarkably knowledgeable about all the local routes and extremely polite throughout the journey. Furthermore, the vehicle was maintained in a spotless and clean condition. For the purpose of Durga Puja pandal hopping, I believe that Broomboom cabs is undoubtedly the premier choice available within the city.",
      timeAgo: "1 week ago",
    },
    {
      id: "rev-9",
      name: "Uttam Barman",
      avatar:
        "https://images.unsplash.com/photo-1622037022824-0c71d511ef3c?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      comment:
        "We had booked an Innova to go to Mysore with our pets, so was looking for best pet friendly cabs and came across BroomBoom Cabs. Easy to book via WhatsApp, paid Pet Charges as I had 2 dogs and 1 Cat with me. Pricing was good and most importantly driver was very helpful in helping the pets come out of the car. Very good fellows. Good service at best budget friendly rates.",
      timeAgo: "2 weeks ago",
    },
    {
      id: "rev-10",
      name: "Surya Roy",
      avatar:
        "https://images.unsplash.com/photo-1614289371518-722f2615943d?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      comment:
        "I booked a Tempo Traveller for a group journey from Bangalore to Coorg. The vehicle was clean, spacious, and ideal for our group. The driver was punctual and well-mannered. BroomBoom Cabs handled everything professionally and the fare remained exactly as quoted.",
      timeAgo: "3 weeks ago",
    },
    {
      id: "rev-11",
      name: "Bhaskar",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      comment:
        "I had a very positive experience with BroomBoom Cabs for Hyderabad to Srisailam for 2 days, driver was supportive making my journey comfortable. Everything went smoothly, with fares as Quoted, price kms starts from my location. I was very pleased with their service, the support team was also approachable and connect frequently.",
      timeAgo: "1 month ago",
    },
    {
      id: "rev-12",
      name: "Subham Mohanty",
      avatar:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      comment:
        "Right from trips booking on-line, upto both car trips to & fro Jairambati, we had a friendly & useful experience. My experience with broomboom was great. The driver arrived on time, was well aware of the route and very polite. He drove very well without causing any inconvenience. This makes us biased to look for BROOMBOOM CABS for our future requirements also. Excellent service. Thank you, BROOMBOOM CABS.",
      timeAgo: "2 months ago",
    },
    {
      id: "rev-13",
      name: "Akil Ahmed",
      avatar:
        "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      comment:
        "My elderly parents traveled from Bagdogra Airport to Gangtok. BroomBoom ensured a petrol-included package with no surprise costs. The support team kept me updated, and the driver even assisted with luggage. Very safe for senior citizens. After this trip, I can confidently say this is a genuine company, based on the current trip experiences.",
      timeAgo: "3 weeks ago",
    },
    {
      id: "rev-14",
      name: "Ishika",
      avatar:
        "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      comment:
        "I Booked Mumbai to Shirdi roundtrip for my parents and senior family members. Usually after advance payment cab companies stop caring, but BroomBoom support kept responding properly even during temple waiting hours. The driver, Mr Patil, was patient and respectful throughout the journey, waited for us to complete the Darshan too. I had a great experience with BroomBoom Cabs and use it for my future trips rather than other app.",
      timeAgo: "1 month ago",
    },
    {
      id: "rev-15",
      name: "Nivedita",
      avatar:
        "https://images.unsplash.com/photo-1619895862022-09114b41f16f?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      comment:
        "Broomboom cabs provided good service to me, I was travelling with my pet dog to BLR airport and out station, the drivers were punctual, well behaved professional, the cabs were clean and I had a good experience and i highly recommend them to people travelling with pets.",
      timeAgo: "2 weeks ago",
    },
    {
      id: "rev-16",
      name: "श्रीकांत पांडे",
      avatar:
        "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      comment:
        "Excellent services provided, a very pleasant experience with a user friendly booking app. Reserving a vehicle was very easy. I got a car in good condition specially petrol variant as I wanted for my luggage, driver Hanumath BroomBoom pilot is very supportive and took care of halts too for our lunch during the trip, good driving skills and good attitude. Will love to use for my parents always. Overall excellent services.",
      timeAgo: "3 months ago",
    },
    {
      id: "rev-17",
      name: "Kirthana",
      avatar:
        "https://images.unsplash.com/photo-1614283233556-f35b0c801ef1?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      comment:
        "The driver was extremely sweet. The ride from Bangalore to Chennai was smooth and there was no hassle. Travelling with my pet has never been easier!",
      timeAgo: "1 week ago",
    },
    {
      id: "rev-18",
      name: "Manav",
      avatar:
        "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      comment:
        "I booked BroomBoom Cabs for a Bangalore to Coorg weekend trip. The process was transparent and I didn’t face any fraud issues. The cab was spacious, had charging points, and driver knew Kannada & English which helped a lot. A genuine service I can trust again.",
      timeAgo: "2 months ago",
    },
  ];

  const toggleReadMore = (id: string) => {
    // Pause auto-scroll briefly when a review is expanded/collapsed
    pauseUntilRef.current = Date.now() + 8000;
    setExpandedReviews((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const getScrollStep = () => {
    const el = scrollRef.current;
    if (!el) return 320;

    const firstCard = el.firstElementChild as HTMLElement | null;
    const trackStyles = window.getComputedStyle(el);
    const gap =
      parseFloat(trackStyles.columnGap || trackStyles.gap || "20") || 20;

    return firstCard ? firstCard.offsetWidth + gap : 320;
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      // Give the user a short break before auto-scroll resumes
      pauseUntilRef.current = Date.now() + 8000;

      const scrollAmount = getScrollStep();
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  /* ======================================================== */
  /* AUTO SCROLL: moves right, loops back to the start at end */
  /* ======================================================== */
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const AUTO_SCROLL_DELAY = 3500; // ms between each card shift

    const interval = window.setInterval(() => {
      // Skip if the user is hovering or recently interacted
      if (isHoveredRef.current) return;
      if (Date.now() < pauseUntilRef.current) return;

      const { scrollLeft, scrollWidth, clientWidth } = el;
      const atEnd = scrollLeft + clientWidth >= scrollWidth - 8;

      if (atEnd) {
        // Loop back to the first review
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: getScrollStep(), behavior: "smooth" });
      }
    }, AUTO_SCROLL_DELAY);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="py-8 sm:py-12 bg-slate-50/60">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ======================================================== */}
        {/* REVIEW SECTION BACKGROUND BOX */}
        {/* ======================================================== */}
        <div className="bg-[#f0f4f9] rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-8 lg:p-10 relative transition-all">
          {/* Section Heading */}
          <div className="flex flex-col items-center justify-center gap-2.5 mb-8 sm:mb-10 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white shadow-xs border border-slate-200">
              <img
                src="/logo.png"
                alt="BroomBoom Logo"
                className="w-5 h-5 rounded-full object-contain"
              />
              <span className="text-xs font-black uppercase tracking-wider text-slate-800">
                Verified Rider Reviews
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-bold text-[#1f305e] tracking-tight">
              Our Valuable Customer Feedback
            </h2>
          </div>

          {/* Carousel Container with Left / Right Navigation */}
          <div
            className="relative"
            onMouseEnter={() => {
              isHoveredRef.current = true;
            }}
            onMouseLeave={() => {
              isHoveredRef.current = false;
            }}
            onTouchStart={() => {
              isHoveredRef.current = true;
            }}
            onTouchEnd={() => {
              isHoveredRef.current = false;
              pauseUntilRef.current = Date.now() + 8000;
            }}
          >
            {/* Left Arrow Button */}
            <button
              type="button"
              onClick={() => scroll("left")}
              aria-label="Previous reviews"
              className="hidden sm:flex absolute -left-3 lg:-left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-md border border-slate-200/90 items-center justify-center text-slate-700 hover:text-[#1f305e] hover:shadow-lg hover:scale-105 z-20 cursor-pointer transition-all"
            >
              <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
            </button>

            {/* Right Arrow Button */}
            <button
              type="button"
              onClick={() => scroll("right")}
              aria-label="Next reviews"
              className="hidden sm:flex absolute -right-3 lg:-right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-md border border-slate-200/90 items-center justify-center text-slate-700 hover:text-[#1f305e] hover:shadow-lg hover:scale-105 z-20 cursor-pointer transition-all"
            >
              <ChevronRight className="w-5 h-5 stroke-[2.5]" />
            </button>

            {/* Review Cards Track */}
            <div
              ref={scrollRef}
              className="flex gap-5 sm:gap-6 overflow-x-auto scroll-smooth pb-2 pt-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none'] snap-x snap-mandatory"
            >
              {reviews.map((item) => {
                // Increased limit slightly for bigger cards
                const isLong = item.comment.length > 150;
                const isExpanded = !!expandedReviews[item.id];
                const displayComment =
                  isLong && !isExpanded
                    ? `${item.comment.slice(0, 150).trimEnd()}…`
                    : item.comment;

                return (
                  <div
                    key={item.id}
                    // 3 Cards per row perfectly calibrated with the gap
                    className="w-[85vw] max-w-[320px] sm:max-w-none sm:w-[350px] lg:w-[calc(33.333%-16px)] shrink-0 snap-start bg-white rounded-2xl p-4 sm:p-6 shadow-[0_2px_12px_rgba(0,0,0,0.06)] border border-slate-100/90 flex flex-col justify-between transition-all hover:shadow-md"
                  >
                    <div>
                      {/* Top: Avatar, Name & 5 Stars */}
                      <div className="flex items-center gap-3.5">
                        <img
                          src={item.avatar}
                          alt={item.name}
                          loading="lazy"
                          className="w-12 h-12 rounded-full object-cover shrink-0 border border-slate-100 shadow-xs"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                              item.name
                            )}&background=1f305e&color=fff&bold=true`;
                          }}
                        />
                        <div>
                          <h3 className="font-bold text-slate-900 text-base sm:text-lg leading-tight">
                            {item.name}
                          </h3>
                          <div className="flex items-center gap-0.5 mt-1">
                            {[...Array(item.rating)].map((_, i) => (
                              <Star
                                key={i}
                                className="w-4 h-4 fill-amber-400 text-amber-400"
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Middle: Review Comment + Read More */}
                      <p className="text-sm sm:text-[14.5px] text-slate-600 leading-relaxed mt-4">
                        {displayComment}
                      </p>

                      {isLong && (
                        <button
                          type="button"
                          onClick={() => toggleReadMore(item.id)}
                          className="mt-2 text-xs font-semibold text-[#1f305e] hover:underline cursor-pointer"
                        >
                          {isExpanded ? "Read less" : "Read more"}
                        </button>
                      )}
                    </div>

                    {/* Bottom: Google Badge Only (Timestamp Removed) */}
                    <div className="mt-6 pt-4 flex items-center">
                      <div className="flex items-center gap-2.5">
                        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                          <path
                            fill="#4285F4"
                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                          />
                          <path
                            fill="#34A853"
                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                          />
                          <path
                            fill="#FBBC05"
                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                          />
                          <path
                            fill="#EA4335"
                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                          />
                        </svg>
                        <div className="flex flex-col text-[11px] leading-tight text-slate-500 font-medium">
                          <span>Posted on</span>
                          <span className="font-semibold text-slate-700">
                            Google
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};