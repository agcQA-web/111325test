import { useState, useEffect } from "react";
import { Star, Minus, Plus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";

interface BookingCardProps {
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  maxGuests: number;
  checkIn?: Date;
  checkOut?: Date;
  guests: number;
  onCheckInChange: (date: Date | undefined) => void;
  onCheckOutChange: (date: Date | undefined) => void;
  onGuestsChange: (guests: number) => void;
}

export default function BookingCard({
  pricePerNight = 450,
  rating = 4.95,
  reviewCount = 127,
  maxGuests = 8,
  checkIn,
  checkOut,
  guests = 2,
  onCheckInChange,
  onCheckOutChange,
  onGuestsChange,
}: BookingCardProps) {
  const [guestPopoverOpen, setGuestPopoverOpen] = useState(false);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);

  useEffect(() => {
    onGuestsChange(adults + children);
  }, [adults, children, onGuestsChange]);

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const nights = calculateNights();
  const subtotal = nights * pricePerNight;
  const cleaningFee = 75;
  const serviceFee = Math.round(subtotal * 0.14);
  const total = subtotal + cleaningFee + serviceFee;

  const handleReserve = () => {
    if (!checkIn || !checkOut) {
      alert("Please select check-in and check-out dates");
      return;
    }
    alert(`Booking confirmed!\nTotal: $${total}\nGuests: ${guests}`);
  };

  return (
    <Card className="sticky top-8 shadow-xl border-gray-200">
      <CardContent className="p-6">
        {/* Price and Rating */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <span className="text-2xl font-semibold">${pricePerNight}</span>
            <span className="text-gray-600"> / night</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-current" />
            <span className="font-semibold">{rating}</span>
            <span className="text-gray-600">({reviewCount} reviews)</span>
          </div>
        </div>

        {/* Date Pickers */}
        <div className="grid grid-cols-2 border border-gray-300 rounded-lg overflow-hidden mb-4">
          <Popover>
            <PopoverTrigger asChild>
              <button className="p-3 text-left border-r border-gray-300 hover:bg-gray-50">
                <div className="text-xs font-semibold uppercase">Check-in</div>
                <div className="text-sm">
                  {checkIn ? format(checkIn, "MM/dd/yyyy") : "Add date"}
                </div>
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={checkIn}
                onSelect={onCheckInChange}
                disabled={(date) => date < new Date()}
                initialFocus
              />
            </PopoverContent>
          </Popover>

          <Popover>
            <PopoverTrigger asChild>
              <button className="p-3 text-left hover:bg-gray-50">
                <div className="text-xs font-semibold uppercase">Checkout</div>
                <div className="text-sm">
                  {checkOut ? format(checkOut, "MM/dd/yyyy") : "Add date"}
                </div>
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={checkOut}
                onSelect={onCheckOutChange}
                disabled={(date) => date < (checkIn || new Date())}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Guest Selector */}
        <Popover open={guestPopoverOpen} onOpenChange={setGuestPopoverOpen}>
          <PopoverTrigger asChild>
            <button className="w-full p-3 text-left border border-gray-300 rounded-lg hover:bg-gray-50">
              <div className="text-xs font-semibold uppercase">Guests</div>
              <div className="text-sm">{guests} guests</div>
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-80" align="start">
            <div className="space-y-4">
              {/* Adults */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">Adults</div>
                  <div className="text-sm text-gray-600">Age 13+</div>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 rounded-full"
                    onClick={() => setAdults(Math.max(1, adults - 1))}
                    disabled={adults <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-8 text-center">{adults}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 rounded-full"
                    onClick={() => setAdults(Math.min(maxGuests, adults + 1))}
                    disabled={adults + children >= maxGuests}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Children */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">Children</div>
                  <div className="text-sm text-gray-600">Ages 2-12</div>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 rounded-full"
                    onClick={() => setChildren(Math.max(0, children - 1))}
                    disabled={children <= 0}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-8 text-center">{children}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 rounded-full"
                    onClick={() => setChildren(Math.min(maxGuests - adults, children + 1))}
                    disabled={adults + children >= maxGuests}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Infants */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">Infants</div>
                  <div className="text-sm text-gray-600">Under 2</div>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 rounded-full"
                    onClick={() => setInfants(Math.max(0, infants - 1))}
                    disabled={infants <= 0}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-8 text-center">{infants}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8 rounded-full"
                    onClick={() => setInfants(infants + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        {/* Reserve Button */}
        <Button
          className="w-full mt-4 h-12 text-base font-semibold"
          style={{ backgroundColor: "#FF5A5F" }}
          onClick={handleReserve}
        >
          Reserve
        </Button>

        <p className="text-center text-sm text-gray-600 mt-3">
          You won't be charged yet
        </p>

        {/* Price Breakdown */}
        {nights > 0 && (
          <>
            <Separator className="my-6" />
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="underline">
                  ${pricePerNight} x {nights} nights
                </span>
                <span>${subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="underline">Cleaning fee</span>
                <span>${cleaningFee}</span>
              </div>
              <div className="flex justify-between">
                <span className="underline">Service fee</span>
                <span>${serviceFee}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>${total}</span>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
