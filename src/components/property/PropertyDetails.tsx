import { useState } from "react";
import { Star, Wifi, Tv, UtensilsCrossed, Car, Waves, Dumbbell, Palmtree, Wind } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

interface PropertyDetailsProps {
  title: string;
  location: string;
  rating: number;
  reviewCount: number;
  host: {
    name: string;
    avatar: string;
    joinedDate: string;
  };
  amenities: Array<{ icon: string; label: string }>;
  description: string;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
}

const iconMap: Record<string, any> = {
  wifi: Wifi,
  tv: Tv,
  kitchen: UtensilsCrossed,
  parking: Car,
  pool: Waves,
  gym: Dumbbell,
  beach: Palmtree,
  ac: Wind,
};

export default function PropertyDetails({
  title = "Beautiful Property",
  location = "Location",
  rating = 5.0,
  reviewCount = 0,
  host = { name: "Host", avatar: "", joinedDate: "2024" },
  amenities = [],
  description = "",
  bedrooms = 1,
  bathrooms = 1,
  maxGuests = 2,
}: PropertyDetailsProps) {
  const [showFullDescription, setShowFullDescription] = useState(false);

  const truncatedDescription = description.split("\n\n")[0];

  return (
    <div className="space-y-6">
      {/* Title and Basic Info */}
      <div>
        <h1 className="text-3xl font-semibold mb-2">{title}</h1>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-current" />
            <span className="font-semibold">{rating}</span>
          </div>
          <span className="underline font-semibold">{reviewCount} reviews</span>
          <span className="underline font-semibold">{location}</span>
        </div>
      </div>

      <Separator />

      {/* Host Info */}
      <div className="flex items-center gap-4">
        <Avatar className="h-14 w-14">
          <AvatarImage src={host.avatar} alt={host.name} />
          <AvatarFallback>{host.name[0]}</AvatarFallback>
        </Avatar>
        <div>
          <h3 className="font-semibold text-lg">Hosted by {host.name}</h3>
          <p className="text-gray-600 text-sm">Joined in {host.joinedDate}</p>
        </div>
      </div>

      <Separator />

      {/* Property Stats */}
      <div className="grid grid-cols-3 gap-4 py-4">
        <div className="text-center">
          <div className="text-2xl font-semibold">{maxGuests}</div>
          <div className="text-gray-600 text-sm">guests</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-semibold">{bedrooms}</div>
          <div className="text-gray-600 text-sm">bedrooms</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-semibold">{bathrooms}</div>
          <div className="text-gray-600 text-sm">bathrooms</div>
        </div>
      </div>

      <Separator />

      {/* Description */}
      <div>
        <h2 className="text-xl font-semibold mb-4">About this place</h2>
        <div className="text-gray-700 leading-relaxed whitespace-pre-line">
          {showFullDescription ? description : truncatedDescription}
        </div>
        {description.length > truncatedDescription.length && (
          <Button
            variant="link"
            className="px-0 font-semibold underline mt-2"
            onClick={() => setShowFullDescription(!showFullDescription)}
          >
            {showFullDescription ? "Show less" : "Show more"}
          </Button>
        )}
      </div>

      <Separator />

      {/* Amenities */}
      <div>
        <h2 className="text-xl font-semibold mb-4">What this place offers</h2>
        <div className="grid grid-cols-2 gap-4">
          {amenities.map((amenity, index) => {
            const Icon = iconMap[amenity.icon] || Wifi;
            return (
              <div key={index} className="flex items-center gap-3">
                <Icon className="h-6 w-6 text-gray-700" />
                <span>{amenity.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
