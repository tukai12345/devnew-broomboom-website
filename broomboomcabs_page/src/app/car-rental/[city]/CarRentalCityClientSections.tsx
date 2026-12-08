"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Car,
  Clock,
  Sparkles,
  Plane,
  ChevronRight,
  MapPin,
  CheckCircle2,
  Navigation,
  Compass,
  Building,
  ShoppingBag,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { CityServiceInfo } from "@/data/cityServicesData";

interface CarRentalCityClientSectionsProps {
  cityData: CityServiceInfo;
}

export const CarRentalCityClientSections: React.FC<
  CarRentalCityClientSectionsProps
> = ({ cityData }) => {
  const cityName = cityData.cityName;
  const airportCode = cityData.airportCode;
  const airportName = cityData.airportName || `${cityName} Airport`;
  const hotspots = cityData.popularLocalHotspots?.length
    ? cityData.popularLocalHotspots.slice(0, 3).join(", ")
    : `${cityName} city landmarks, shopping hubs, and business districts`;

  const scrollToHeroSearch = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Categorized Directory Links
  const linksCategories = [
    {
      category: "Car Rental & Tempo Traveller Fleet in Kolkata",
      icon: <Car className="w-4 h-4 text-amber-500 shrink-0" />,
      links: [
        { label: "17 Seater Tempo Traveller on rent in Kolkata", href: "/car-rental/17-seater-tempo-traveller-on-rent-in-kolkata" },
        { label: "20 Seater Tempo Traveller on rent in Kolkata", href: "/car-rental/20-seater-tempo-traveller-on-rent-in-kolkata" },
        { label: "26 Seater Force Traveller on rent in Kolkata", href: "/car-rental/26-seater-force-traveller-on-rent-in-kolkata" },
        { label: "Durga Puja Car Rental Packages", href: "/car-rental/durga-puja-car-rental-packages" },
        { label: "Kolkata Durga Puja Pandal 2024", href: "/durga-puja/kolkata-durga-puja-pandal-2024" },
        { label: "Kolkata Durga Puja Taxi for Pandal Sightseeing", href: "/taxi-service/kolkata-durga-puja-taxi-for-pandal-sightseeing" },
        { label: "8 Seater Car for Rent in Hyderabad", href: "/car-rental/8-seater-car-for-rent-in-hyderabad" },
      ],
    },
    {
      category: "Visit Temples in Kolkata (Pilgrimage Taxi)",
      icon: <Compass className="w-4 h-4 text-amber-500 shrink-0" />,
      links: [
        { label: "Dakshineswar Kali Temple Taxi Service", href: "/taxi-service-temple-kolkata/dakhineswar" },
        { label: "Kalighat Kali Temple Taxi Service", href: "/taxi-service-temple-kolkata/kalighat" },
        { label: "Belur Math Taxi Service", href: "/taxi-service-temple-kolkata/belurmath" },
        { label: "Tarakeswar Temple Taxi Service", href: "/taxi-service-temple-kolkata/tarakeswar" },
        { label: "ISKCON (Mayapur) Taxi Service", href: "/taxi-service-temple-kolkata/iskcon%28mayapur%29" },
        { label: "Hangseshwari Temple Taxi Service", href: "/taxi-service-temple-kolkata/hangseswari" },
        { label: "Tarapith Temple Taxi Service", href: "/taxi-service-temple-kolkata/tarapith" },
        { label: "108 Shiva Mandir Taxi Service", href: "/taxi-service-temple-kolkata/108sibamandir" },
        { label: "Jagannath Temple Puri Taxi Service", href: "/taxi-service-temple-kolkata/jagannathtemplepuri" },
      ],
    },
    {
      category: "Shopping Malls Taxi Service in Kolkata",
      icon: <ShoppingBag className="w-4 h-4 text-amber-500 shrink-0" />,
      links: [
        { label: "South City Mall Taxi Service", href: "/taxi-service/southcitymallkolkata" },
        { label: "City Center 1 Mall Taxi Service", href: "/taxi-service-shoppingmalls-kolkata/citycenter1mall" },
        { label: "Quest Mall Taxi Service", href: "/taxi-service-shoppingmalls-kolkata/questmall" },
        { label: "Avani Riverside Mall Taxi Service", href: "/taxi-service-shoppingmalls-kolkata/avaniriversidemall" },
        { label: "Acropolis Mall Taxi Service", href: "/taxi-service-shoppingmalls-kolkata/acropolismall" },
      ],
    },
    {
      category: "Office & Tech Park Pickup & Drop in Kolkata",
      icon: <Building className="w-4 h-4 text-amber-500 shrink-0" />,
      links: [
        { label: "TCS Pickup & Drop in Kolkata", href: "/corporate-pick-drop-kolkata/tcs" },
        { label: "Technopolis Pickup & Drop in Kolkata", href: "/corporate-pick-drop-kolkata/technopolis" },
        { label: "Wipro Pickup & Drop in Kolkata", href: "/corporate-pick-drop-kolkata/wipro" },
        { label: "Infosys Pickup & Drop in Kolkata", href: "/corporate-pick-drop-kolkata/infosys" },
        { label: "HCL Pickup & Drop in Kolkata", href: "/corporate-pick-drop-kolkata/hcl" },
        { label: "Cognizant Pickup & Drop in Kolkata", href: "/corporate-pick-drop-kolkata/cognizant" },
        { label: "Concentrix Pickup & Drop in Kolkata", href: "/corporate-pick-drop-kolkata/concentrix" },
        { label: "Accenture Pickup & Drop in Kolkata", href: "/corporate-pick-drop-kolkata/accenture" },
      ],
    },
    {
      category: "Taxi Service Nearby Kolkata",
      icon: <MapPin className="w-4 h-4 text-amber-500 shrink-0" />,
      links: [
        { label: "Taxi Service near Howrah", href: "/taxi-near/howrah" },
        { label: "Taxi Service near Hooghly", href: "/taxi-near/hooghly" },
        { label: "Taxi service near Kharagpur", href: "/taxi-near/kharagpur" },
        { label: "Taxi service near Birbhum", href: "/taxi-near/Birbhum" },
        { label: "Taxi service near Durgapur", href: "/taxi-near/durgapur" },
        { label: "Taxi service near Asansol", href: "/taxi-near/asansol" },
        { label: "Taxi service near Jalpaiguri", href: "/taxi-near/jalpaiguri" },
        { label: "Taxi service near Kalimpong", href: "/taxi-service-taxi-near/kalimpong" },
        { label: "Taxi service near South 24 Parganas", href: "/taxi-near/south24parganas" },
        { label: "Taxi Service near Bandel", href: "/taxi-near/Bandel" },
        { label: "Taxi Service near Bansberia", href: "/taxi-near/Bansberia" },
      ],
    },
    {
      category: "Airport Taxi Service Kolkata",
      icon: <Plane className="w-4 h-4 text-amber-500 shrink-0" />,
      links: [
        { label: "Kolkata Airport to Gangasagar Cabs", href: "/taxi-service/kolkata-airport-to-gangasagar-cabs" },
        { label: "Kolkata Airport to Digha Cabs", href: "/taxi-service/kolkata-airport-to-digha-cabs" },
        { label: "Kolkata Airport to Mandarmani Cabs", href: "/taxi-service/kolkata-airport-to-mandarmani-cabs" },
        { label: "Kolkata Airport to Siliguri Cabs", href: "/taxi-service/kolkata-airport-to-siliguri-cabs" },
        { label: "Kolkata Airport To Gangtok Cabs", href: "/taxi-service/kolkata-airport-to-gangtok-cabs" },
        { label: "Kolkata Airport to Haldia Taxi Fare", href: "/taxi-service/kolkata-airport-to-haldia-taxi-fare" },
        { label: "Kolkata Airport to Jaipur Taxi Fare", href: "/taxi-service/kolkata-airport-to-jaipur-taxi-fare" },
        { label: "Kolkata Airport to Visakhapatnam Taxi Fare", href: "/taxi-service/kolkata-airport-to-visakhapatnam-taxi-fare" },
        { label: "Kolkata Airport to Delhi Cabs", href: "/taxi-service/kolkata-airport-to-delhi-cabs" },
        { label: "Kolkata Airport to Varanasi Cabs", href: "/taxi-service/kolkata-airport-to-varanasi-cabs" },
        { label: "Kolkata Airport to Manali Taxi Fare", href: "/taxi-service/kolkata-airport-to-manali-taxi-fare" },
        { label: "Kolkata Airport to Bangalore Cabs", href: "/taxi-service/kolkata-airport-to-bangalore-cabs" },
        { label: "Kolkata Airport to Bhubaneswar Cabs", href: "/taxi-service/kolkata-airport-to-bhubaneswar-cabs" },
        { label: "Kolkata Airport to Patna Taxi Fare", href: "/taxi-service/kolkata-airport-to-patna-taxi-fare" },
        { label: "Kolkata Airport to Ranchi Taxi Fare", href: "/taxi-service/kolkata-airport-to-ranchi-taxi-fare" },
        { label: "Kolkata Airport to Jamshedpur Taxi Fare", href: "/taxi-service/kolkata-airport-to-jamshedpur-taxi-fare" },
        { label: "Kolkata Airport to Guwahati Taxi Fare", href: "/taxi-service/kolkata-airport-to-guwahati-taxi-fare" },
        { label: "Kolkata Airport to Muzaffarpur Taxi Fare", href: "/taxi-service/kolkata-airport-to-muzaffarpur-taxi-fare" },
        { label: "Kolkata Airport to Malda Cabs", href: "/taxi-service/kolkata-airport-to-malda-cabs" },
        { label: "Kolkata Airport to Budge Budge Cabs", href: "/taxi-service/kolkata-airport-to-budge-budge-cabs" },
        { label: "Kolkata Airport to Barasat Cab", href: "/taxi-service/kolkata-airport-to-barasat-cabs" },
        { label: "Kolkata Airport to Serampore Cabs", href: "/taxi-service/kolkata-airport-to-serampore-cabs" },
        { label: "Kolkata Airport to Konnagar Cabs", href: "/taxi-service/kolkata-airport-to-konnagar-cabs" },
        { label: "Kolkata Airport to Howrah Cabs", href: "/taxi-service/kolkata-airport-to-howrah-cabs" },
        { label: "Kolkata Airport to Sodepur Cabs", href: "/taxi-service/kolkata-airport-to-sodepur-cabs" },
        { label: "Kolkata Airport to Maheshtala Cabs", href: "/taxi-service/kolkata-airport-to-maheshtala-cabs" },
        { label: "Kolkata Airport to Kankinara Cabs", href: "/taxi-service/kolkata-airport-to-kankinara-cabs" },
        { label: "Kolkata Airport to Chinsurah Cabs", href: "/taxi-service/kolkata-airport-to-chinsurah-cabs" },
        { label: "Kolkata Airport to Shyamnagar Cabs", href: "/taxi-service/kolkata-airport-to-shyamnagar-cabs" },
        { label: "Kolkata Airport to Bawali Cabs", href: "/taxi-service/kolkata-airport-to-bawali-cabs" },
        { label: "Kolkata Airport to Sonarpur Cabs", href: "/taxi-service/kolkata-airport-to-sonarpur-cabs" },
        { label: "Kolkata Airport to Uluberia Cabs", href: "/taxi-service/kolkata-airport-to-uluberia-cabs" },
        { label: "Kolkata Airport to Basirhat Cabs", href: "/taxi-service/kolkata-airport-to-basirhat-cabs" },
        { label: "Kolkata Airport to Joka Cabs", href: "/taxi-service/kolkata-airport-to-joka-cabs" },
        { label: "Kolkata Airport to Kalyani Cabs", href: "/taxi-service/kolkata-airport-to-kalyani-cabs" },
        { label: "Kolkata Airport to Ranaghat Cabs", href: "/taxi-service/kolkata-airport-to-ranaghat-cabs" },
        { label: "Kolkata Airport to Kakdwip Cabs", href: "/taxi-service/kolkata-airport-to-kakdwip-cabs" },
        { label: "Kolkata Airport to Tribeni Cabs", href: "/taxi-service/kolkata-airport-to-tribeni-cabs" },
        { label: "Kolkata Airport to Petrapole Cabs", href: "/taxi-service/kolkata-airport-to-petrapole-cabs" },
        { label: "Kolkata Airport to Kolaghat Cabs", href: "/taxi-service/kolkata-airport-to-kolaghat-cabs" },
        { label: "Kolkata Airport to Tamluk Cabs", href: "/taxi-service/kolkata-airport-to-tamluk-cabs" },
        { label: "Kolkata Airport to Arambag Cabs", href: "/taxi-service/kolkata-airport-to-arambag-cabs" },
        { label: "Kolkata Airport to Jayrambati Cabs", href: "/taxi-service/kolkata-airport-to-jayrambati-cabs" },
        { label: "Kolkata Airport to Hooghly Cabs", href: "/taxi-service/kolkata-airport-to-hooghly-cabs" },
        { label: "Kolkata Airport to Ghatal cabs", href: "/taxi-service/kolkata-airport-to-ghatal-cabs" },
        { label: "Kolkata Airport to Taki Cabs", href: "/taxi-service/kolkata-airport-to-taki-cabs" },
        { label: "Kolkata Airport to Raichak Cabs", href: "/taxi-service/kolkata-airport-to-raichak%20-cabs" },
        { label: "Kolkata Airport to Burdwan Cabs", href: "/taxi-service/kolkata-airport-to-burdwan-cabs" },
        { label: "Kolkata Airport to Bishnupur Cabs", href: "/taxi-service/kolkata-airport-to-bishnupur-cabs" },
        { label: "Kolkata Airport to Sunderban Cabs", href: "/taxi-service/kolkata-airport-to-sunderban-cabs" },
        { label: "Kolkata Airport to Medinipur Cabs", href: "/taxi-service/kolkata-airport-to-medinipur-cabs" },
        { label: "Kolkata Airport to Tarakeswar Cabs", href: "/taxi-service/kolkata-airport-to-tarakeswar-cabs" },
        { label: "Kolkata Airport to Mayapur Cabs", href: "/taxi-service/kolkata-airport-to-mayapur-cabs" },
        { label: "Kolkata Airport to Shantiniketan Cabs", href: "/taxi-service/kolkata-airport-to-shantiniketan-cabs" },
        { label: "Kolkata Airport to Bolpur Cabs", href: "/taxi-service/kolkata-airport-to-bolpur-cabs" },
        { label: "Kolkata Airport to Durgapur Cabs", href: "/taxi-service/kolkata-airport-to-durgapur-cabs" },
        { label: "Kolkata Airport to Kharagpur Taxi", href: "/taxi-service/kolkata-airport-to-kharagpur-taxi" },
        { label: "Kolkata Airport to Bakkhali Cabs", href: "/taxi-service/kolkata-airport-to-bakkhali-cabs" },
        { label: "Kolkata Airport to Murshidabad Cabs", href: "/taxi-service/kolkata-airport-to-murshidabad-cabs" },
        { label: "Kolkata Airport to Asansol Cabs", href: "/taxi-service/kolkata-airport-to-asansol-cabs" },
        { label: "Kolkata Airport to Tarapith Cabs", href: "/taxi-service/kolkata-airport-to-tarapith-cabs" },
        { label: "Kolkata Airport to Behala Cabs", href: "/taxi-service/kolkata-airport-to-behala-cabs" },
        { label: "Kolkata Airport to Krishnanagar Cabs", href: "/taxi-service/kolkata-airport-to-krishnanagar-cabs" },
        { label: "Kolkata Airport to Chennai Cabs", href: "/taxi-service/kolkata-airport-to-chennai-cabs" },
      ],
    },
    {
      category: "Taxi Service From & To Kolkata",
      icon: <Navigation className="w-4 h-4 text-amber-500 shrink-0" />,
      links: [
        { label: "Kolkata to Mandarmani Cabs", href: "/kolkata/kolkata-to-mandarmani-cabs" },
        { label: "Kolkata to Digha Cabs", href: "/kolkata/kolkata-to-digha-cabs" },
        { label: "Kolkata to Puri Cabs", href: "/kolkata/kolkata-to-puri-cabs" },
        { label: "Kolkata to Howrah Cabs", href: "/kolkata/kolkata-to-howrah-cabs" },
        { label: "Kolkata to Kharagpur Cabs", href: "/kolkata-to-kharagpur/cabs" },
        { label: "Kolkata to Jalpaiguri Cabs", href: "/kolkata-to-jalpaiguri/cabs" },
        { label: "Kolkata to Murshidabad Cabs", href: "/kolkata-to-murshidabad/cabs" },
        { label: "Kolkata to Darjeeling Cabs", href: "/kolkata-to-darjeeling/cabs" },
        { label: "Kolkata to Siliguri Cabs", href: "/taxi-service-kolkata-to-siliguri/cabs" },
        { label: "Kolkata to Delhi Cabs", href: "/kolkata/kolkata-to-delhi-cabs" },
        { label: "Kolkata to Sundarban Cabs", href: "/kolkata/kolkata-to-sundarban-cabs" },
        { label: "Kolkata to Santiniketan Cabs", href: "/kolkata/kolkata-to-santiniketan-cabs" },
        { label: "Kolkata to Bangalore Cabs", href: "/kolkata/kolkata-to-bangalore-cabs" },
        { label: "Kolkata to Mumbai Cabs", href: "/kolkata/kolkata-to-mumbai-cabs" },
        { label: "Kalyani to Kolkata Cabs", href: "/taxi-service/kalyanitokolkatacabs" },
        { label: "Puri to Kolkata Cabs", href: "/taxi-service/puritokolkatacabs" },
        { label: "Ranchi to Kolkata Cabs", href: "/taxi-service/ranchitokolkatacabs" },
        { label: "Asansol to Kolkata Cabs", href: "/taxi-service-asansol-to-kolkata/cabs" },
        { label: "Digha to Kolkata Cab", href: "/taxi-service-digha-to-kolkata/cab" },
        { label: "Howrah Junction to Kolkata Airport Taxi Fare", href: "/taxi-service/howrah-junction-to-kolkata-airport-taxi-fare" },
        { label: "Dharmatala to Shalimar Station Taxi Fare", href: "/taxi-service/dharmatala-to-shalimar-station-taxi-fare" },
        { label: "Kolkata Airport to Kolkata Station Taxi Fare", href: "/taxi-service/kolkata-airport-to-kolkata-station-taxi-fare" },
      ],
    },
    {
      category: "Self Drive Car Rentals in Hyderabad",
      icon: <Car className="w-4 h-4 text-amber-500 shrink-0" />,
      links: [
        { label: "Rent a Car in Hyderabad for a Day Self Drive", href: "/self-driven/rent-a-car-in-hyderabad-for-a-day-self-drive" },
        { label: "Best Self Drive Car Rentals Hyderabad", href: "/self-driven/best-self-drive-car-rentals-hyderabad" },
        { label: "Self Drive Luxury Car Rentals Hyderabad", href: "/self-driven/self-drive-luxury-car-rentals-hyderabad" },
        { label: "Self Drive Cars in Kukatpally", href: "/self-driven/self-drive-cars-in-kukatpally" },
        { label: "Self Drive Cars in Medipally", href: "/self-driven/self-drive-cars-in-medipally" },
        { label: "Self Drive Cars Kothapet", href: "/self-driven/self-drive-cars-kothapet" },
        { label: "Self Drive Cars in Madhapur", href: "/self-driven/self-drive-cars-in-madhapur" },
        { label: "Self Drive Cars in Hyderabad Uppal", href: "/self-driven/self-drive-cars-in-hyderabad-uppal" },
        { label: "Self Drive Cars near LB Nagar", href: "/self-driven/self-drive-cars-near-lb-nagar" },
        { label: "Self Drive Cars Secunderabad", href: "/self-driven/self-drive-cars-secunderabad" },
        { label: "Self Drive Cars Gachibowli", href: "/self-driven/self-drive-cars-gachibowli" },
        { label: "Self Drive Cars in Boduppal", href: "/self-driven/self-drive-cars-in-boduppal" },
      ],
    },
    {
      category: "Reserved Airport Cabs & Himalayan Transfers",
      icon: <Plane className="w-4 h-4 text-amber-500 shrink-0" />,
      links: [
        { label: "Bagdogra Airport to Sikkim Reserved Cab Services", href: "/reserved-cabs/bagdogra-airport-to-sikkim" },
        { label: "Bagdogra Airport to Kalimpong Reserved Cab Service", href: "/reserved-cabs/bagdogra-airport-to-kalimpong" },
        { label: "Bagdogra Airport to Nepal Reserved Cab Services", href: "/reserved-cabs/bagdogra-airport-to-nepal" },
        { label: "Guwahati Airport to Shillong Reserved Cab Service", href: "/reserved-cabs/guwahati-airport-to-shillong" },
      ],
    },
    {
      category: "Popular City to Outstation & Pilgrimage Routes",
      icon: <Compass className="w-4 h-4 text-amber-500 shrink-0" />,
      links: [
        { label: "Delhi to Agra Cab Fare", href: "/taxi-service/delhi-to-agra-cab-fare" },
        { label: "Delhi to Haridwar Taxi Fare", href: "/taxi-service/delhi-to-haridwar-innova-taxi-fare" },
        { label: "Delhi to Corbett Taxi Fare", href: "/taxi-service/delhi-to-corbett-taxi-fare" },
        { label: "Delhi to Nainital Taxi Price", href: "/taxi-service/delhi-airport-to-nainital-taxi-price" },
        { label: "Delhi to Prayagraj Taxi Fare", href: "/taxi-service/delhi-to-prayagraj-taxi-fare" },
        { label: "Kolkata to Prayagraj Taxi Fare", href: "/taxi-service/kolkata-to-prayagraj-taxi-fare" },
        { label: "Rishikesh to Kedarnath Taxi Fare", href: "/taxi-service/rishikesh-to-kedarnath-taxi-fare" },
        { label: "Rishikesh to Badrinath Taxi Service", href: "/taxi-service/rishikesh-to-badrinath-taxi-service" },
        { label: "Rishikesh to Chopta Taxi Fare", href: "/taxi-service/rishikesh-to-chopta-taxi-fare" },
        { label: "Bangalore to Coorg Cab Cost", href: "/taxi-service/bangalore-to-coorg-cab-cost" },
        { label: "Bangalore to Mysore Taxi Fare", href: "/taxi-service/bangalore-to-mysore-taxi-fare" },
        { label: "Bangalore to Ooty Taxi Fare", href: "/taxi-service/bangalore-to-ooty-taxi-fare" },
        { label: "Bangalore to Chikmagalur Cab Service", href: "/book-taxi/bangalore-to-chikmagalur-cab-service" },
        { label: "Bangalore to Nandi Hills Taxi Service", href: "/book-taxi/bangalore-to-nandi-hills-taxi-service" },
        { label: "Pune Airport to Shirdi Taxi Service", href: "/taxi-service/pune-airport-to-shirdi-taxi-service" },
        { label: "Mumbai to Nashik Cabs at cheapest rate", href: "/book-taxi/mumbai-to-nashik-cabs-at-cheapest-rate" },
        { label: "Mumbai to Mahabaleshwar Taxi Fare", href: "/taxi-service/mumbai-to-mahabaleshwar-taxi-fare" },
      ],
    },
    {
      category: "Pet-Friendly Cab Services Across India",
      icon: <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />,
      links: [
        { label: "Pet Friendly Cab Service in Kolkata", href: "/taxi-service/pet-friendly-cab-in-kolkata" },
        { label: "Pet Friendly Cab in Panjim", href: "/taxi-service/pet-friendly-cab-in-panjim" },
        { label: "Pet Friendly Cab in Patna", href: "/taxi-service/pet-friendly-cab-in-patna" },
        { label: "Pet Friendly Cab in Puri", href: "/taxi-service/pet-friendly-cab-in-puri" },
        { label: "Pet Friendly Cab in Raipur", href: "/taxi-service/pet-friendly-cab-in-raipur" },
        { label: "Pet Friendly Cab in Ranchi", href: "/taxi-service/pet-friendly-cab-in-ranchi" },
        { label: "Pet Friendly Cab in Rishikesh", href: "/taxi-service/pet-friendly-cab-in-rishikesh" },
        { label: "Pet Friendly Cab in Shimla", href: "/taxi-service/pet-friendly-cab-in-shimla" },
        { label: "Pet Friendly Cab in Siliguri", href: "/taxi-service/pet-friendly-cab-in-siliguri" },
        { label: "Pet Friendly Cab in Surat", href: "/taxi-service/pet-friendly-cab-in-surat" },
        { label: "Pet Friendly Cab in Thane", href: "/taxi-service/pet-friendly-cab-in-thane" },
        { label: "Pet Friendly Cab in Vellore", href: "/taxi-service/pet-friendly-cab-in-vellore" },
      ],
    },
  ];

  const travelModes = [
    { title: "Half Day Cab in Kolkata", desc: "4-5 hours local disposal for temple visits, shopping, and dining." },
    { title: "Full Day Cab in Kolkata", desc: "8-12 hours flexible package with unlimited stops across city & suburbs." },
    { title: "One Way Cab from Kolkata", desc: "Pay only for one-way drops to Digha, Mandarmani, Siliguri, or Puri." },
    { title: "One Way Cab to Kolkata", desc: "Guaranteed doorstep drop from airports, districts, and nearby states." },
    { title: "Round Trip from Kolkata", desc: "Dedicated chauffeur stays with you throughout your outstation tour." },
    { title: "Round Trip to Kolkata", desc: "Comfortable round-trip travel for business summits and family visits." },
  ];

  // Data for new sections
  const rentalPackages = [
    {
      title: "3 Hours / 30 KM – Quick Ride",
      desc: `Need a car for a short city trip? Our 3-hour cab booking in ${cityName} is ideal for quick errands, shopping, appointments and short-distance travel. Enjoy convenient local transportation without booking a vehicle for the entire day.`
    },
    {
      title: "5 Hours / 50 KM – Half Day",
      desc: `Our half-day car rental in ${cityName} is perfect for shopping, personal appointments and multiple city stops. Book a 5-hour cab booking with a professional driver and enjoy comfortable transportation throughout your scheduled journey.`
    },
    {
      title: "8 Hours / 80 KM – Full Day",
      desc: `Explore ${cityName} comfortably with our 8-hour cab booking package. This full-day car rental in ${cityName} is suitable for sightseeing, business meetings, family outings and multiple destinations across the city.`
    },
    {
      title: "10 Hours / 100 KM – Extended Full Day",
      desc: `Need extra time for your city travel? Our 10-hour rental package gives you additional flexibility for longer schedules, business commitments, shopping trips and family activities. Enjoy a convenient ${cityName} car hire service throughout the day.`
    },
    {
      title: "12 Hours / 120 KM – Premium Full Day",
      desc: `For extended travel requirements, choose our 12-hour cab booking in ${cityName}. This package is ideal for full-day business schedules, special occasions, family outings and extensive city travel with a dedicated chauffeur-driven car.`
    },
  ];

  const carTypes = [
    {
      title: `Hatchback Rental in ${cityName}`,
      desc: `Book an affordable hatchback rental in ${cityName} for everyday city travel, shopping and short-distance journeys. Ideal for individuals and small families looking for economical local transportation.`,
    },
    {
      title: `Sedan Rental in ${cityName}`,
      desc: `Choose a sedan rental in ${cityName} for comfortable business travel, family outings and professional appointments. Enjoy additional luggage space and a smooth travel experience with a dedicated driver.`,
    },
    {
      title: `SUV Rental in ${cityName}`,
      desc: `Need more space and comfort? Our SUV rental options are suitable for larger families, group travel and extended city journeys. Book an SUV with a professional driver for convenient local transportation.`,
    },
    {
      title: `Ertiga Rental in ${cityName}`,
      desc: `Book an Ertiga rental in ${cityName} for comfortable group travel and family outings. With spacious seating and practical luggage capacity, it is a suitable choice for family trips, shopping and business transportation.`,
    },
    {
      title: `Innova Crysta Rental in ${cityName}`,
      desc: `Choose an Innova Crysta rental in ${cityName} for premium comfort and spacious interiors. Ideal for corporate travel, special occasions, family transportation and customers looking for a premium chauffeur-driven car rental experience.`,
    },
  ];

  const travelRequirements = [
    {
      title: `Corporate Car Rental in ${cityName}`,
      desc: `Arrange corporate car rental in ${cityName} for office transportation, client meetings, employee travel and business events. Our chauffeur-driven car rental options help businesses arrange convenient transportation for their professional requirements.`,
    },
    {
      title: `Family Car Rental in ${cityName}`,
      desc: `Planning a family outing or a day around ${cityName}? Book a spacious car rental in ${cityName} for comfortable family travel, shopping, medical appointments and city sightseeing. Choose from multiple vehicle categories according to your family size.`,
    },
    {
      title: `Shopping and City Tour in ${cityName}`,
      desc: `Explore ${cityName}'s shopping destinations, markets and popular attractions with a local car rental service. Book an hourly cab or full-day taxi to visit multiple locations comfortably without worrying about arranging separate transportation.`,
    },
    {
      title: `Business Meetings and Events in ${cityName}`,
      desc: `Travel conveniently between business meetings, conferences, hotels and corporate events with a ${cityName} car hire service. Choose flexible hourly rental packages for professional schedules that require reliable city transportation.`,
    },
    {
      title: `Wedding and Special Occasions in ${cityName}`,
      desc: `Make your special occasions more convenient with car rental in ${cityName} for weddings, family functions, parties and celebrations. Choose a suitable vehicle for guest transportation and personal travel requirements.`,
    },
  ];

  return (
    <div id="car-rental-custom-sections" className="w-full bg-slate-50/60 py-8 space-y-16">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* 3 IMAGE FEATURE CARDS */}
        <div className="space-y-12">
          
          {/* Card 1: Left Image, Right Content */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 lg:p-10 transition-all hover:shadow-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 relative">
                <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-2xl shadow-md border border-slate-200/80 group">
                  <Image
                    src="/images/car-rental-kolkata-darshan.jpg"
                    alt={`Car Rental for ${cityName} Darshan`}
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                  <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-amber-400 text-xs font-bold border border-white/10 shadow-sm">
                    City Sightseeing & Tours
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200/60">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Explore Historic {cityName} with Local Chauffeurs</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Book Local Car Rental in {cityName}
                </h2>
                <div className="space-y-3 text-slate-600 text-sm sm:text-base leading-relaxed">
  <p>
    Looking for reliable car rental in {cityName}? BroomBoom Cabs offers convenient local car rental services with professional drivers for daily travel, shopping, business meetings and family outings. Book a car rental in {cityName} with flexible hourly and full-day packages, transparent pricing and doorstep pickup. Choose from a range of chauffeur-driven cars for comfortable city travel.
  </p>
</div>
                <div className="pt-2 flex flex-wrap gap-2 text-xs font-semibold text-slate-700">
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ Local Knowledgeable Drivers</span>
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ Unlimited Sightseeing Stops</span>
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ AC Sedans, SUVs & Travellers</span>
                </div>
              </div>
            </div>
          </section>

          {/* Card 2: Right Image, Left Content */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 lg:p-10 transition-all hover:shadow-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4 order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200/60">
                  <Plane className="w-3.5 h-3.5" />
                  <span>On-Time {airportCode ? `${airportCode} ` : ""}Airport Transfers</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Car Rental with Driver in {cityName}
                </h2>
<div className="space-y-3 text-slate-600 text-sm sm:text-base leading-relaxed">
  <p>
    Book a car rental with driver in {cityName} for comfortable and hassle-free city journeys. Our chauffeur-driven car rental service is ideal for personal travel, office commutes, family outings and business trips. Enjoy convenient pickup and drop-off with experienced drivers.
  </p>
</div>
                <div className="pt-2 flex flex-wrap gap-2 text-xs font-semibold text-slate-700">
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ Flight Tracking</span>
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ Free Airport Wait Time</span>
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ Luggage Help</span>
                </div>
              </div>
              <div className="lg:col-span-5 relative order-1 lg:order-2">
                <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-2xl shadow-md border border-slate-200/80 group">
                  <Image
                    src="/images/car-rental-kolkata-airport.jpg"
                    alt={`Car rental near ${cityName} Airport`}
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-amber-400 text-xs font-bold border border-white/10 shadow-sm">
                    {cityName} Airport{airportCode ? ` (${airportCode})` : ""}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Card 3: Left Image, Right Content */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 lg:p-10 transition-all hover:shadow-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 relative">
                <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-2xl shadow-md border border-slate-200/80 group">
                  <Image
                    src="/images/car-rental-hire-kolkata.jpg"
                    alt={`Hire a rental car in and around ${cityName}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-amber-400 text-xs font-bold border border-white/10 shadow-sm">
                    Hourly & Daily Rentals
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200/60">
                  <Car className="w-3.5 h-3.5" />
                  <span>Flexible 1h to 48h Chauffeur Packages</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Online Cab Rental Booking in {cityName}
                </h2>
               <div className="space-y-3 text-slate-600 text-sm sm:text-base leading-relaxed">
  <p>
    Book your cab rental in {cityName} online with BroomBoom Cabs. Choose your preferred vehicle, select an hourly package and schedule your ride in just a few steps. Whether you need a 3-hour cab booking or a full-day rental, enjoy a simple and convenient booking experience.
  </p>
</div>
                <div className="pt-2 flex flex-wrap gap-2 text-xs font-semibold text-slate-700">
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ Transparent Billing</span>
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ 24x7 Active Support</span>
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ Zero Extra Charges</span>
                </div>
              </div>
            </div>
          </section>

        </div>

        {/* DETAILED EDITORIAL SECTION: PACKAGES, CAR TYPES, TRAVEL REQUIREMENTS, PLACES TO VISIT & ROAD TRIP */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 lg:p-10 space-y-10">
          
          {/* Sub-block 1: {cityName} Car Rental Packages and Pricing */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              {cityName} Car Rental Packages and Pricing
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mb-6">
              Choose from flexible {cityName} car rental packages designed for different travel durations and distances. Whether you need an hourly cab booking or a full-day car rental in {cityName}, BroomBoom Cabs offers multiple options to suit your travel plans and budget.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {rentalPackages.map((item, idx) => (
                <div
                  key={idx}
                  onClick={scrollToHeroSearch}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-amber-300 hover:shadow-sm transition-all flex flex-col justify-between cursor-pointer group"
                >
                  <div>
                    <h3 className="font-bold text-slate-900 text-base mb-2 group-hover:text-amber-600 transition-colors">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sub-block 2: Choose Your Rental Car in {cityName} */}
          <div className="border-t border-slate-100 pt-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              Choose Your Rental Car in {cityName}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mb-6">
              Find the right vehicle for your journey with BroomBoom Cabs. We offer multiple car rental options in {cityName}, from economical hatchbacks to spacious premium SUVs. Choose your preferred {cityName} car hire option based on passenger capacity, comfort and travel requirements.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {carTypes.map((item, idx) => (
                <div
                  key={idx}
                  onClick={scrollToHeroSearch}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-amber-300 hover:shadow-sm transition-all flex flex-col justify-between cursor-pointer group"
                >
                  <div>
                    <h3 className="font-bold text-slate-900 text-base mb-2 group-hover:text-amber-600 transition-colors">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sub-block 3: Car Rental for Different Travel Requirements */}
          <div className="border-t border-slate-100 pt-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              Car Rental for Different Travel Requirements
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mb-6">
              Whether you are travelling for work, family activities or special occasions, BroomBoom Cabs provides flexible car rental in {cityName} for different requirements. Select a suitable vehicle and rental duration for convenient local transportation.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {travelRequirements.map((item, idx) => (
                <div
                  key={idx}
                  onClick={scrollToHeroSearch}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-amber-300 hover:shadow-sm transition-all flex flex-col justify-between cursor-pointer group"
                >
                  <div>
                    <h3 className="font-bold text-slate-900 text-base mb-2 group-hover:text-amber-600 transition-colors">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sub-block 4: Car Rental Service Across {cityName} */}
          <div className="border-t border-slate-100 pt-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              Car Rental Service Across {cityName}:
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mb-6">
              Book a car rental for 8 hours 80 km package or 10 hours 100 km package with BroomBoom Cabs in the vehicle of your choice.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  title: "Car Rental in Salt Lake",
                  tag: "IT Hub • Sector V",
                  desc: "Book hourly and full-day car rentals in Salt Lake Sector I–V for corporate meetings, tech park visits, and city errands.",
                  href: "/taxi-service/car-rental-in-salt-lake",
                },
                {
                  title: "Car Rental in New Town",
                  tag: "Eco Park • Action Area",
                  desc: "Hire chauffeur-driven AC Sedans and SUVs in New Town for business parks, Eco Park outings, and airport transfers.",
                  href: "/taxi-service/car-rental-in-new-town",
                },
                {
                  title: "Car Rental in Park Street",
                  tag: "Central • Dining & Offices",
                  desc: "Convenient hourly car rentals around Park Street, Esplanade, and Central Kolkata with unlimited stops.",
                  href: "/taxi-service/car-rental-in-park-street",
                },
                {
                  title: "Car Rental in Howrah",
                  tag: "Station • Riverside",
                  desc: "Reliable car rental pickups and drops across Howrah Station, Shibpur, and surrounding localities 24x7.",
                  href: "/taxi-service/car-rental-in-howrah",
                },
                {
                  title: "Car Rental in Rajarhat",
                  tag: "Airport Corridor",
                  desc: "Flexible 2 to 12-hour car rental packages in Rajarhat with verified chauffeurs and transparent billing.",
                  href: "/taxi-service/car-rental-in-rajarhat",
                },
                {
                  title: "Car Rental in Behala",
                  tag: "South-West Hub",
                  desc: "Affordable hourly car rentals in Behala for family shopping, hospital visits, and local city travel.",
                  href: "/taxi-service/car-rental-in-behala",
                },
                {
                  title: "Car Rental in Garia",
                  tag: "South Kolkata",
                  desc: "Book clean AC Hatchbacks, Sedans, and Innova Crysta in Garia for full-day city disposal and weekend trips.",
                  href: "/taxi-service/car-rental-in-garia",
                },
              ].map((item, idx) => (
                <Link
                  key={idx}
                  href={item.href}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-amber-300 hover:shadow-sm transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="font-bold text-slate-900 text-base group-hover:text-amber-600 transition-colors">{item.title}</h3>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 shrink-0">
                        {item.tag}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Sub-block 5: Kolkata road trip by car rental */}
          <div className="border-t border-slate-100 pt-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
              Local Taxi Service for Personal and Business Travel:
            </h2>
            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
  <p>
    Choose our local taxi rental in {cityName} for personal and professional travel requirements. From everyday city journeys to corporate meetings and airport transfers, our local taxi service offers flexible rental options to make travelling across {cityName} easier.
  </p>
</div>
          </div>

        </section>

        {/* HOW TO BOOK RENTAL CAB SECTION (ABOVE FAQ) */}
        <section className="relative overflow-hidden bg-gradient-to-br from-white via-amber-50/40 to-slate-50 rounded-3xl border border-amber-200/80 shadow-md p-6 sm:p-10 lg:p-12">
          {/* Decorative Ambient Glow */}
          <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-rose-300/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-emerald-300/15 blur-3xl" />

          {/* Centered Heading & Intro in Middle of Card */}
          <div className="relative z-10 max-w-3xl mx-auto text-center mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-800 bg-gradient-to-r from-rose-50 via-amber-100 to-emerald-50 px-4 py-1.5 rounded-full border border-amber-300/80 shadow-sm mb-4">
              <Sparkles className="w-4 h-4 text-rose-500" />
              <span>Easy 3-Step Procedure</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              How to Book a Rental Cab in {cityName}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Booking a car rental with BroomBoom Cabs is an easy 3-step procedure. You can book
              directly from the best car rental app in {cityName}, BroomBoom Cabs, or via our online booking website.
            </p>
          </div>

          {/* 3-Step Cards Grid */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Desktop Connecting Line */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-[4.75rem] left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-rose-300 via-amber-400 to-emerald-300 z-0"
            />

            {/* Step 1 */}
            <div className="relative z-10 group bg-white/95 backdrop-blur-sm rounded-2xl border border-rose-100 p-6 sm:p-7 shadow-sm hover:shadow-xl hover:border-rose-400 hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <span className="inline-block bg-rose-50 text-rose-700 border border-rose-200 text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full mb-4 shadow-sm">
                Step 01
              </span>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 text-white flex items-center justify-center shadow-lg shadow-rose-500/30 mb-5 group-hover:scale-110 transition-transform duration-300">
                <MapPin className="w-7 h-7 stroke-[2.2]" />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2.5 group-hover:text-rose-600 transition-colors">
                Enter Pickup Location &amp; Package
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Select your doorstep pickup location in {cityName}, choose your hourly rental package (2 hrs to 12 hrs), and pick your travel date and time.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative z-10 group bg-white/95 backdrop-blur-sm rounded-2xl border border-amber-100 p-6 sm:p-7 shadow-sm hover:shadow-xl hover:border-amber-400 hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <span className="inline-block bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full mb-4 shadow-sm">
                Step 02
              </span>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 flex items-center justify-center shadow-lg shadow-amber-400/35 mb-5 group-hover:scale-110 transition-transform duration-300">
                <Car className="w-7 h-7 stroke-[2.2]" />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2.5 group-hover:text-amber-600 transition-colors">
                Choose Your Rental Car
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Compare transparent package fares across AC Hatchbacks, Sedans, SUVs, Innova Crysta, and Tempo Travellers with zero hidden charges.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative z-10 group bg-white/95 backdrop-blur-sm rounded-2xl border border-emerald-100 p-6 sm:p-7 shadow-sm hover:shadow-xl hover:border-emerald-400 hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <span className="inline-block bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full mb-4 shadow-sm">
                Step 03
              </span>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30 mb-5 group-hover:scale-110 transition-transform duration-300">
                <CheckCircle2 className="w-7 h-7 stroke-[2.2]" />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2.5 group-hover:text-emerald-600 transition-colors">
                Confirm &amp; Enjoy Your Ride
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Confirm your rental booking with a small advance token and get instant chauffeur details for a smooth, unlimited-stop ride in {cityName}.
              </p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};