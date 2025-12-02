import livingRoom from "@assets/generated_images/modern_minimalist_living_room_with_white_and_light_blue_accents.png";
import kitchen from "@assets/generated_images/scandinavian_kitchen_design.png";
import bedroom from "@assets/generated_images/modern_luxury_bedroom.png";
import office from "@assets/generated_images/minimalist_home_office.png";

export const DESIGNERS = [
  {
    id: 1,
    name: "Elena Sterling",
    business: "Sterling Interiors",
    location: "San Francisco, CA",
    rating: 4.9,
    experience: 8,
    price: "$150/hr",
    styles: ["Modern", "Minimalist", "Scandinavian"],
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    portfolio: [livingRoom, kitchen, office, bedroom],
    about: "Award-winning interior designer focused on creating sustainable, minimalist spaces that breathe.",
  },
  {
    id: 2,
    name: "Marcus Chen",
    business: "Chen Design Studio",
    location: "New York, NY",
    rating: 4.7,
    experience: 5,
    price: "$120/hr",
    styles: ["Industrial", "Modern", "Luxury"],
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    portfolio: [bedroom, livingRoom, kitchen],
    about: "Specializing in high-end residential projects and luxury renovations.",
  },
  {
    id: 3,
    name: "Sarah Jenkins",
    business: "Cozy Corners",
    location: "Austin, TX",
    rating: 4.8,
    experience: 12,
    price: "$95/hr",
    styles: ["Traditional", "Bohemian", "Farmhouse"],
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400",
    portfolio: [kitchen, office, livingRoom],
    about: "Bringing warmth and character to every home. I love mixing old with new.",
  },
  {
    id: 4,
    name: "David Ross",
    business: "Ross Architecture & Design",
    location: "Chicago, IL",
    rating: 5.0,
    experience: 15,
    price: "$200/hr",
    styles: ["Contemporary", "Mid-Century", "Luxury"],
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    portfolio: [office, bedroom, livingRoom, kitchen],
    about: "Architectural approach to interior design. Clean lines, functional spaces.",
  }
];

export const STYLES = [
  "Modern", "Minimalist", "Scandinavian", "Industrial", 
  "Traditional", "Bohemian", "Farmhouse", "Mid-Century", "Luxury", "Coastal"
];

export const REQUESTS = [
  {
    id: 101,
    clientName: "Alice Johnson",
    projectType: "Living Room Renovation",
    budget: "$5,000 - $10,000",
    status: "Pending",
    date: "2024-10-24",
  },
  {
    id: 102,
    clientName: "Michael Smith",
    projectType: "Full Home Design",
    budget: "$20,000+",
    status: "Approved",
    date: "2024-10-20",
  }
];

export const CHATS = [
  {
    id: 1,
    name: "Elena Sterling",
    lastMessage: "I've sent over the mood board. Let me know what you think!",
    time: "10:30 AM",
    unread: 2,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
  },
  {
    id: 2,
    name: "Marcus Chen",
    lastMessage: "Can we reschedule our call to Tuesday?",
    time: "Yesterday",
    unread: 0,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
  }
];