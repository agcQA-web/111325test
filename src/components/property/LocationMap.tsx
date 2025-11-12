import { MapPin } from "lucide-react";
import { Separator } from "@/components/ui/separator";

interface LocationMapProps {
  location: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export default function LocationMap({
  location = "Location",
  coordinates = { lat: 0, lng: 0 },
}: LocationMapProps) {
  // Using a static map image from OpenStreetMap
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${coordinates.lng - 0.05},${coordinates.lat - 0.05},${coordinates.lng + 0.05},${coordinates.lat + 0.05}&layer=mapnik&marker=${coordinates.lat},${coordinates.lng}`;

  return (
    <div className="space-y-6">
      <Separator />

      <div>
        <h2 className="text-2xl font-semibold mb-4">Where you'll be</h2>
        
        {/* Map Container */}
        <div className="rounded-xl overflow-hidden border border-gray-200 mb-4">
          <iframe
            width="100%"
            height="400"
            frameBorder="0"
            scrolling="no"
            marginHeight={0}
            marginWidth={0}
            src={mapUrl}
            title="Property location map"
            className="w-full"
          />
        </div>

        {/* Location Info */}
        <div className="flex items-start gap-3">
          <MapPin className="h-5 w-5 text-gray-700 mt-1" />
          <div>
            <h3 className="font-semibold text-lg mb-2">{location}</h3>
            <p className="text-gray-700 leading-relaxed">
              This is an approximate location. The exact address will be provided after booking confirmation for privacy and security reasons.
            </p>
          </div>
        </div>

        {/* Neighborhood Description */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-semibold mb-2">About the neighborhood</h4>
          <p className="text-gray-700 text-sm leading-relaxed">
            Located in one of the most desirable coastal areas, this property offers easy access to pristine beaches, world-class restaurants, and local attractions. The neighborhood is known for its stunning ocean views, peaceful atmosphere, and proximity to shopping and entertainment venues.
          </p>
        </div>
      </div>
    </div>
  );
}
