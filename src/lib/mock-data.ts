export interface Club {
  id: string;
  name: string;
  category: string;
  description: string;
  imageUrl?: string;
  memberCount: number;
  tags: string[];
}

export interface Activity {
  id: string;
  clubId: string;
  title: string;
  date: string;
  location: string;
}

export const CLUBS: Club[] = [
  {
    id: "c1",
    name: "SIT Programming Club",
    category: "Technology",
    description: "A community for coding enthusiasts, algorithm solvers, and app developers at SIT.",
    memberCount: 120,
    tags: ["Coding", "Hackathon", "Web Dev"],
  },
  {
    id: "c2",
    name: "Robotics Society",
    category: "Engineering",
    description: "Building the future of automation. We participate in national robotics competitions.",
    memberCount: 85,
    tags: ["Hardware", "AI", "Competition"],
  },
  {
    id: "c3",
    name: "Design Studio",
    category: "Arts",
    description: "Exploring UI/UX, graphic design, and 3D modeling. Turning ideas into visual reality.",
    memberCount: 60,
    tags: ["UI/UX", "Graphics", "Figma"],
  },
  {
    id: "c4",
    name: "Music Production",
    category: "Arts",
    description: "For producers, DJs, and musicians. We mix beats and host campus events.",
    memberCount: 95,
    tags: ["Audio", "DJ", "Events"],
  },
  {
    id: "c5",
    name: "Esports Association",
    category: "Gaming",
    description: "Competitive gaming at SIT. Join our teams for Valorant, LoL, and Smash Bros.",
    memberCount: 200,
    tags: ["Gaming", "Tournament"],
  }
];

export const ACTIVITIES: Activity[] = [
  {
    id: "a1",
    clubId: "c1",
    title: "Intro to Next.js Workshop",
    date: "2026-04-24T18:00:00Z",
    location: "Lab 3A",
  },
  {
    id: "a2",
    clubId: "c2",
    title: "Drone Assembly Session",
    date: "2026-04-25T15:00:00Z",
    location: "Engineering Wing",
  },
  {
    id: "a3",
    clubId: "c5",
    title: "Spring Campus Tournament",
    date: "2026-04-30T10:00:00Z",
    location: "Main Auditorium",
  }
];
