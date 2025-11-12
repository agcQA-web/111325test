import { useState } from "react";
import ImageGallery from "./property/ImageGallery";
import BookingCard from "./property/BookingCard";
import PropertyDetails from "./property/PropertyDetails";
import ReviewsSection from "./property/ReviewsSection";
import LocationMap from "./property/LocationMap";

// Mock property data
const propertyData = {
  id: "1",
  title: "Stunning Beachfront Villa with Ocean Views",
  location: "Malibu, California",
  rating: 4.95,
  reviewCount: 127,
  pricePerNight: 450,
  images: [
    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
    "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1200&q=80",
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
  ],
  host: {
    name: "Sarah Johnson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    joinedDate: "2019",
  },
  amenities: [
    { icon: "wifi", label: "Wifi" },
    { icon: "tv", label: "TV" },
    { icon: "kitchen", label: "Kitchen" },
    { icon: "parking", label: "Free parking" },
    { icon: "pool", label: "Pool" },
    { icon: "gym", label: "Gym" },
    { icon: "beach", label: "Beach access" },
    { icon: "ac", label: "Air conditioning" },
  ],
  description: `Escape to paradise in this stunning beachfront villa with breathtaking ocean views. This luxurious 4-bedroom, 3-bathroom home offers the perfect blend of comfort and elegance, ideal for families or groups seeking an unforgettable coastal getaway.

The open-concept living area features floor-to-ceiling windows that frame spectacular sunset views, while the gourmet kitchen is fully equipped for culinary adventures. Step outside to your private deck with infinity pool, outdoor dining area, and direct beach access.

Each bedroom is thoughtfully designed with premium linens and en-suite bathrooms. The master suite boasts a private balcony overlooking the Pacific Ocean. Modern amenities include high-speed WiFi, smart TVs, and central air conditioning throughout.

Located in exclusive Malibu, you're minutes from world-class dining, shopping, and entertainment. Whether you're looking to relax by the pool, explore tide pools, or catch waves, this villa offers the ultimate California coastal experience.`,
  maxGuests: 8,
  bedrooms: 4,
  bathrooms: 3,
  reviews: [
    {
      id: "1",
      guestName: "Michael Chen",
      guestAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
      rating: 5,
      date: "March 2024",
      comment: "Absolutely incredible property! The views were even better than the photos. Sarah was a wonderful host and very responsive. We'll definitely be back!",
    },
    {
      id: "2",
      guestName: "Emily Rodriguez",
      guestAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
      rating: 5,
      date: "February 2024",
      comment: "Perfect for our family vacation. The kids loved the pool and beach access. The house was spotless and had everything we needed.",
    },
    {
      id: "3",
      guestName: "David Thompson",
      guestAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
      rating: 5,
      date: "January 2024",
      comment: "Stunning location and beautiful home. Watched dolphins from the deck every morning. Highly recommend!",
    },
  ],
  coordinates: { lat: 34.0259, lng: -118.7798 },
};

export default function PropertyListing() {
  const [checkIn, setCheckIn] = useState<Date | undefined>();
  const [checkOut, setCheckOut] = useState<Date | undefined>();
  const [guests, setGuests] = useState(2);

  return (
    <div className="min-h-screen bg-white">
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Image Gallery */}
        <ImageGallery images={propertyData.images} />

        {/* Content Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Property Details */}
          <div className="lg:col-span-2 space-y-8">
            <PropertyDetails
              title={propertyData.title}
              location={propertyData.location}
              rating={propertyData.rating}
              reviewCount={propertyData.reviewCount}
              host={propertyData.host}
              amenities={propertyData.amenities}
              description={propertyData.description}
              bedrooms={propertyData.bedrooms}
              bathrooms={propertyData.bathrooms}
              maxGuests={propertyData.maxGuests}
            />

            <ReviewsSection
              rating={propertyData.rating}
              reviewCount={propertyData.reviewCount}
              reviews={propertyData.reviews}
            />

            <LocationMap
              location={propertyData.location}
              coordinates={propertyData.coordinates}
            />
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <BookingCard
              pricePerNight={propertyData.pricePerNight}
              rating={propertyData.rating}
              reviewCount={propertyData.reviewCount}
              maxGuests={propertyData.maxGuests}
              checkIn={checkIn}
              checkOut={checkOut}
              guests={guests}
              onCheckInChange={setCheckIn}
              onCheckOutChange={setCheckOut}
              onGuestsChange={setGuests}
            />
          </div>
        </div>
      </div>
    </div>
  );
}