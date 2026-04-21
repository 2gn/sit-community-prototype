import { CLUBS, ACTIVITIES } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Play, Users, MapPin, Calendar as CalendarIcon } from "lucide-react";

export default async function ClubDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const club = CLUBS.find(c => c.id === id);
  
  if (!club) {
    notFound();
  }

  const clubActivities = ACTIVITIES.filter(a => a.clubId === id);

  return (
    <div className="flex flex-col">
      {/* Header/Hero equivalent to Artist/Playlist Header */}
      <div className="flex flex-col md:flex-row items-end gap-6 mb-8 pt-10 pb-8 border-b border-border-gray">
        <div className="w-48 h-48 bg-surface-mid rounded-standard shadow-heavy flex items-center justify-center text-text-silver shrink-0">
          <span className="text-[14px]">No Image</span>
        </div>
        
        <div className="flex flex-col">
          <span className="text-[12px] font-bold text-text-white uppercase tracking-[1.4px] mb-2">{club.category}</span>
          <h1 className="text-[48px] md:text-[64px] font-bold text-text-white leading-none mb-6">
            {club.name}
          </h1>
          <div className="flex items-center gap-2 text-[14px] text-text-white font-bold">
            <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {club.memberCount} members</span>
            <span className="text-text-silver font-normal">• {clubActivities.length} upcoming events</span>
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex items-center gap-6 mb-8">
        <Button variant="play" className="w-14 h-14" size="icon">
          <Play className="w-7 h-7 fill-black-near text-black-near ml-1" />
        </Button>
        <Button variant="outlined" className="px-8">
          Join Club
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content: Activities equivalent to track list */}
        <div className="lg:col-span-2">
          <h2 className="text-[24px] font-bold text-text-white mb-4">Upcoming Events</h2>
          
          {clubActivities.length > 0 ? (
            <div className="flex flex-col">
              {clubActivities.map((activity, index) => (
                <div key={activity.id} className="flex items-center p-4 hover:bg-surface-dark rounded-standard group transition-colors cursor-pointer">
                  <span className="text-text-silver w-8 text-center text-[16px] group-hover:hidden font-spotify">{index + 1}</span>
                  <Play className="w-5 h-5 text-text-white hidden group-hover:block mx-1.5" />
                  
                  <div className="ml-4 flex-1">
                    <h4 className="text-[16px] text-text-white mb-1 group-hover:text-green-spotify font-spotify">{activity.title}</h4>
                    <span className="flex items-center gap-1 text-[14px] text-text-silver font-spotify">
                      <MapPin className="w-3 h-3" /> {activity.location}
                    </span>
                  </div>
                  
                  <div className="text-[14px] text-text-silver flex items-center gap-2 font-spotify">
                    <CalendarIcon className="w-4 h-4" />
                    {new Date(activity.date).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[14px] text-text-silver font-spotify">No upcoming events scheduled.</p>
          )}
        </div>

        {/* Sidebar info */}
        <div>
          <h2 className="text-[24px] font-bold text-text-white mb-4">About</h2>
          <p className="text-[16px] text-text-silver leading-relaxed mb-6 font-spotify">
            {club.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {club.tags.map(tag => (
              <span key={tag} className="text-[12px] font-bold text-text-white bg-surface-mid px-3 py-1 rounded-pill">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
