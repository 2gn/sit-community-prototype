import { CLUBS, ACTIVITIES } from "@/lib/mock-data";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Play } from "lucide-react";

export default function HomePage() {
  const featuredClubs = CLUBS.slice(0, 3);
  const recentActivities = ACTIVITIES.slice(0, 5);

  return (
    <div className="flex flex-col gap-10">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-surface-dark to-black-near p-8 rounded-comfortable mb-4 shadow-medium">
        <h1 className="text-[32px] font-bold text-text-white mb-2">Welcome to SIT Community</h1>
        <p className="text-[16px] text-text-silver mb-6 max-w-2xl">
          Discover clubs, join events, and connect with fellow students at Shibaura Institute of Technology.
        </p>
        <div className="flex gap-4">
          <Link href="/clubs">
            <Button variant="primary">Explore Clubs</Button>
          </Link>
        </div>
      </section>

      {/* Featured Clubs */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[24px] font-bold text-text-white">Featured Clubs</h2>
          <Link href="/clubs" className="text-[14px] font-bold text-text-silver hover:underline hover:text-text-white transition-colors">
            Show all
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredClubs.map((club) => (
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
                  {club.tags.slice(0, 2).map(tag => (
                    <span key={tag} className="text-[10.5px] font-semibold text-text-white bg-black-near px-2 py-1 rounded-[2px] capitalize">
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
      </section>

      {/* Recent Activities */}
      <section>
        <h2 className="text-[24px] font-bold text-text-white mb-6">Upcoming Activities</h2>
        <div className="flex flex-col">
          {recentActivities.map((activity, index) => {
            const club = CLUBS.find(c => c.id === activity.clubId);
            return (
              <div key={activity.id} className="flex items-center p-4 hover:bg-surface-dark rounded-standard group transition-colors cursor-pointer">
                <span className="text-text-silver w-8 text-center text-[16px] group-hover:hidden font-spotify">{index + 1}</span>
                <Play className="w-5 h-5 text-text-white hidden group-hover:block mx-1.5" />
                
                <div className="ml-4 flex-1">
                  <h4 className="text-[16px] text-text-white mb-1 group-hover:text-green-spotify truncate font-spotify">{activity.title}</h4>
                  <span className="text-[14px] text-text-silver font-spotify">{club?.name}</span>
                </div>
                
                <div className="text-[14px] text-text-silver hidden md:block w-48 text-right pr-8 font-spotify">
                  {new Date(activity.date).toLocaleDateString()}
                </div>
                <div className="text-[14px] text-text-silver w-32 text-right font-spotify">
                  {activity.location}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  );
}
