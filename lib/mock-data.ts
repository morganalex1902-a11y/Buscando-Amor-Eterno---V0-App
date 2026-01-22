export interface User {
  id: string;
  name: string;
  age: number;
  photo: string;
  bio: string;
  status?: "online" | "offline";
  interests?: string[];
  distance?: number;
  verified?: boolean;
  age_range?: [number, number];
  height?: string;
  looking_for?: string;
}

export interface Message {
  id: string;
  senderId: string;
  recipientId: string;
  content: string;
  timestamp: Date;
  read: boolean;
}

export interface Match {
  id: string;
  userId: string;
  matchedUserId: string;
  matchedAt: Date;
  status: "pending" | "accepted" | "rejected";
}

// Current logged in user
export const currentUser: User = {
  id: "user-current",
  name: "Alex Chen",
  age: 26,
  photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  bio: "Adventure seeker, coffee lover, dog parent",
  interests: ["travel", "photography", "yoga", "cooking"],
  verified: true,
};

// Sample users for discovery
export const sampleUsers: User[] = [
  {
    id: "user-1",
    name: "Sarah Johnson",
    age: 25,
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    bio: "Artist and wanderer",
    status: "online",
    interests: ["art", "travel", "music"],
    distance: 3,
    verified: true,
  },
  {
    id: "user-2",
    name: "Emma Wilson",
    age: 27,
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    bio: "Fitness enthusiast and foodie",
    status: "online",
    interests: ["fitness", "food", "travel"],
    distance: 5,
    verified: true,
  },
  {
    id: "user-3",
    name: "Jessica Lee",
    age: 24,
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    bio: "Book lover and coffee addict",
    status: "offline",
    interests: ["books", "coffee", "reading"],
    distance: 2,
    verified: false,
  },
  {
    id: "user-4",
    name: "Maria Garcia",
    age: 26,
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    bio: "Yoga instructor, nature lover",
    status: "online",
    interests: ["yoga", "nature", "wellness"],
    distance: 4,
    verified: true,
  },
  {
    id: "user-5",
    name: "Lisa Chen",
    age: 28,
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    bio: "Tech enthusiast and gamer",
    status: "online",
    interests: ["gaming", "tech", "music"],
    distance: 6,
    verified: true,
  },
  {
    id: "user-6",
    name: "Amanda Brown",
    age: 25,
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    bio: "Dog lover, outdoor explorer",
    status: "offline",
    interests: ["dogs", "hiking", "nature"],
    distance: 1,
    verified: true,
  },
];

// Sample matches
export const sampleMatches: User[] = [
  sampleUsers[0],
  sampleUsers[1],
  sampleUsers[3],
];

// Sample conversations
export const sampleConversations = [
  {
    userId: "user-1",
    userName: "Sarah Johnson",
    userPhoto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    lastMessage: "That sounds amazing! Let's meet up ✨",
    timestamp: new Date(Date.now() - 5 * 60000),
    unread: false,
    messages: [
      {
        id: "msg-1",
        senderId: "user-1",
        recipientId: "user-current",
        content: "Hey! How's your day going?",
        timestamp: new Date(Date.now() - 30 * 60000),
        read: true,
      },
      {
        id: "msg-2",
        senderId: "user-current",
        recipientId: "user-1",
        content: "Pretty good! Just finished a yoga class",
        timestamp: new Date(Date.now() - 25 * 60000),
        read: true,
      },
      {
        id: "msg-3",
        senderId: "user-1",
        recipientId: "user-current",
        content: "That sounds amazing! Let's meet up ✨",
        timestamp: new Date(Date.now() - 5 * 60000),
        read: true,
      },
    ],
  },
  {
    userId: "user-2",
    userName: "Emma Wilson",
    userPhoto: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    lastMessage: "See you tomorrow! 😊",
    timestamp: new Date(Date.now() - 2 * 60 * 60000),
    unread: true,
    messages: [
      {
        id: "msg-4",
        senderId: "user-2",
        recipientId: "user-current",
        content: "See you tomorrow! 😊",
        timestamp: new Date(Date.now() - 2 * 60 * 60000),
        read: false,
      },
    ],
  },
  {
    userId: "user-4",
    userName: "Maria Garcia",
    userPhoto: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    lastMessage: "I'd love to go hiking with you",
    timestamp: new Date(Date.now() - 1 * 60 * 60000),
    unread: false,
    messages: [
      {
        id: "msg-5",
        senderId: "user-current",
        recipientId: "user-4",
        content: "Have you been to the hiking trail in the park?",
        timestamp: new Date(Date.now() - 3 * 60 * 60000),
        read: true,
      },
      {
        id: "msg-6",
        senderId: "user-4",
        recipientId: "user-current",
        content: "I'd love to go hiking with you",
        timestamp: new Date(Date.now() - 1 * 60 * 60000),
        read: true,
      },
    ],
  },
];
