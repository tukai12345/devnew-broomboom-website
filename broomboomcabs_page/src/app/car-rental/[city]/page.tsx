import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import {
  TOP_10_CITIES_SERVICES,
  getCityServiceData,
  getServiceMeta,
} from "@/data/cityServicesData";
import { CityServiceClientPage } from "@/app/services/[service]/[city]/CityServiceClientPage";
import {
  CAR_RENTAL_SPECIAL_ROUTES,
  parseSpecialCarRentalSlug,
} from "@/data/carRentalRoutes";
import { SpecialCarRentalClient } from "./SpecialCarRentalClient";
import { CarRentalCityClientSections } from "./CarRentalCityClientSections";

type PageProps = {
  params: Promise<{
    city: string;
  }> | {
    city: string;
  };
};

export async function generateStaticParams() {
  const topCities = TOP_10_CITIES_SERVICES.map((c) => ({
    city: c.cityId,
  }));
  const specialRoutes = CAR_RENTAL_SPECIAL_ROUTES.map((city) => ({
    city,
  }));
  return [...topCities, ...specialRoutes];
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const resolved = await props.params;
  const rawSlug = resolved.city;

  // Check special vehicle / package first
  const specialInfo = parseSpecialCarRentalSlug(rawSlug);
  if (specialInfo) {
    return {
      title: specialInfo.pageTitle,
      description: specialInfo.pageDescription,
      alternates: {
        canonical: specialInfo.canonicalUrl,
      },
      openGraph: {
        title: specialInfo.pageTitle,
        description: specialInfo.pageDescription,
        url: specialInfo.canonicalUrl,
        siteName: "BroomBoom Cabs",
        locale: "en_IN",
        type: "website",
      },
    };
  }

  // Check city service data
  const cityData = getCityServiceData(rawSlug);
  const serviceMeta = getServiceMeta("rental");

  if (!cityData || !serviceMeta) {
    return {
      title: "Hourly Car Rentals | BroomBoom Cabs",
    };
  }

  const cleanCity = rawSlug.toLowerCase();

  return {
    title: `${cityData.cityName} Car Rental with Driver | Hourly & Full Day Cabs – BroomBoom`,
    description: `Book car rental in ${cityData.cityName} with BroomBoom. Choose hourly, half-day and full-day cab packages with professional drivers, transparent fares and easy online booking.`,
    keywords: `car rental ${cityData.cityName} car hire, car rental in ${cityData.cityName} car rental with driver ${cityData.cityName},cab rental ${cityData.cityName}	local taxi rental ${cityData.cityName}, hourly cab booking ${cityData.cityName}	3 hour cab booking, full day car rental ${cityData.cityName}	8 hour cab booking, half day car rental ${cityData.cityName}	5 hour cab booking, taxi for 1 day ${cityData.cityName} 12 hour cab booking,local car rental ${cityData.cityName}	chauffeur driven car rental.`,
    alternates: {
      canonical: `https://www.broomboomcabs.com/car-rental/${cleanCity}`,
    },
    openGraph: {
      title: `Car Rentals in ${cityData.cityName} | BroomBoom Cabs`,
      description: `Book private car rentals in ${cityData.cityName}. Transparent pricing with chauffeur and unlimited stops.`,
      url: `https://www.broomboomcabs.com/car-rental/${cleanCity}`,
      siteName: "BroomBoom Cabs",
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `Car Rentals in ${cityData.cityName} | BroomBoom Cabs`,
      description: `Book private car rentals in ${cityData.cityName} with verified chauffeur and unlimited stops.`,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function HourlyRentalCityPage(props: PageProps) {
  const resolved = await props.params;
  const rawSlug = resolved.city;

  // 1. Check special vehicle rental / tempo traveller / tour package
  const specialInfo = parseSpecialCarRentalSlug(rawSlug);
  if (specialInfo) {
    return <SpecialCarRentalClient info={specialInfo} />;
  }

  // 2. City car rental
  const cityData = getCityServiceData(rawSlug);
  const serviceMeta = getServiceMeta("rental");

  if (!cityData || !serviceMeta) {
    notFound();
  }

  return (
    <CityServiceClientPage
      cityData={cityData}
      serviceMeta={serviceMeta}
      showServiceContentSection={false}
    >
      <CarRentalCityClientSections cityData={cityData} />
    </CityServiceClientPage>
  );
}
