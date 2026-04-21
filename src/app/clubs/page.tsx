import { CLUBS } from "@/lib/mock-data";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Play } from "lucide-react";

export default function ClubsPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-[32px] font-bold text-text-white mb-4">All Clubs</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {CLUBS.map((club) => (
          <Link key={club.id} href={`/clubs/${club.id}`}>
            <Card elevated className="h-full flex flex-col relative group">
              <div className="bg-surface-mid rounded-standard h-40 mb-4 flex items-center justify-center text-text-silver shadow-medium">
                <span className="text-[14px]">No Image</span>
              </div>
              <h3 className="text-[18px] font-semibold text-text-white mb-2 truncate">{club.name}</h3>
              <p className="text-[14px] text-text-silver line-clamp-2 mb-4 flex-1">
                {club.description}
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                {club.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="text-[10.5px] font-semibold text-text-white bg-black-near px-2 py-1 rounded-[2px] capitalize"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Spotify-esque Play Button on Hover */}
              <div className="absolute right-6 bottom-28 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-10">
                <Button variant="play" size="icon">
                  <Play className="w-6 h-6 fill-black-near text-black-near ml-1" />
                </Button>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
