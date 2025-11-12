import { Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";

interface Review {
  id: string;
  guestName: string;
  guestAvatar: string;
  rating: number;
  date: string;
  comment: string;
}

interface ReviewsSectionProps {
  rating: number;
  reviewCount: number;
  reviews: Review[];
}

export default function ReviewsSection({
  rating = 5.0,
  reviewCount = 0,
  reviews = [],
}: ReviewsSectionProps) {
  // Calculate rating breakdown (mock data for demonstration)
  const ratingBreakdown = [
    { stars: 5, percentage: 85 },
    { stars: 4, percentage: 10 },
    { stars: 3, percentage: 3 },
    { stars: 2, percentage: 1 },
    { stars: 1, percentage: 1 },
  ];

  return (
    <div className="space-y-6">
      <Separator />

      {/* Overall Rating */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <Star className="h-6 w-6 fill-current" />
          <h2 className="text-2xl font-semibold">
            {rating} · {reviewCount} reviews
          </h2>
        </div>

        {/* Rating Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {ratingBreakdown.map((item) => (
            <div key={item.stars} className="flex items-center gap-3">
              <span className="text-sm font-medium w-12">{item.stars} star</span>
              <Progress value={item.percentage} className="flex-1 h-2" />
              <span className="text-sm text-gray-600 w-12 text-right">
                {item.percentage}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Review Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {reviews.map((review) => (
          <div key={review.id} className="space-y-3">
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12">
                <AvatarImage src={review.guestAvatar} alt={review.guestName} />
                <AvatarFallback>{review.guestName[0]}</AvatarFallback>
              </Avatar>
              <div>
                <div className="font-semibold">{review.guestName}</div>
                <div className="text-sm text-gray-600">{review.date}</div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {Array.from({ length: review.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="text-gray-700 leading-relaxed">{review.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
