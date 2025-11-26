export interface Contact {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
  about?: string;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  timestamp: Date;
  status?: "pending" | "sent" | "delivered" | "read";
}

export interface Chat {
  id: string;
  contactId: string;
  lastMessage: string;
  timestamp: Date;
  unreadCount: number;
}

export interface Call {
  id: string;
  contactId: string;
  callType: "incoming" | "outgoing" | "missed";
  isVideo: boolean;
  timestamp: Date;
  duration?: number;
}

export const MOCK_CONTACTS: Contact[] = [
  { id: "1", name: "Alice Johnson", phone: "+1234567890", about: "Hey there!" },
  { id: "2", name: "Bob Smith", phone: "+1234567891", about: "Busy" },
  { id: "3", name: "Carol Williams", phone: "+1234567892" },
  { id: "4", name: "David Brown", phone: "+1234567893", about: "At work" },
  { id: "5", name: "Emma Davis", phone: "+1234567894" },
  { id: "6", name: "Frank Miller", phone: "+1234567895", about: "Sleeping" },
  { id: "7", name: "Grace Wilson", phone: "+1234567896" },
  { id: "8", name: "Henry Moore", phone: "+1234567897", about: "On vacation" },
];

export const MOCK_CHATS: Chat[] = [
  {
    id: "1",
    contactId: "1",
    lastMessage: "See you tomorrow!",
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    unreadCount: 2,
  },
  {
    id: "2",
    contactId: "2",
    lastMessage: "Thanks for your help",
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    unreadCount: 0,
  },
  {
    id: "3",
    contactId: "3",
    lastMessage: "Can we reschedule?",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    unreadCount: 1,
  },
  {
    id: "4",
    contactId: "4",
    lastMessage: "Perfect!",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    unreadCount: 0,
  },
  {
    id: "5",
    contactId: "5",
    lastMessage: "Got it, thanks!",
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    unreadCount: 0,
  },
];

export const MOCK_CALLS: Call[] = [
  {
    id: "1",
    contactId: "1",
    callType: "incoming",
    isVideo: true,
    timestamp: new Date(Date.now() - 10 * 60 * 1000),
    duration: 320,
  },
  {
    id: "2",
    contactId: "3",
    callType: "missed",
    isVideo: false,
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: "3",
    contactId: "2",
    callType: "outgoing",
    isVideo: false,
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    duration: 180,
  },
  {
    id: "4",
    contactId: "4",
    callType: "incoming",
    isVideo: true,
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    duration: 420,
  },
];

export const MOCK_MESSAGES: { [chatId: string]: Message[] } = {
  "1": [
    {
      id: "1",
      chatId: "1",
      senderId: "1",
      text: "Hey! How are you doing?",
      timestamp: new Date(Date.now() - 60 * 60 * 1000),
      status: "read",
    },
    {
      id: "2",
      chatId: "1",
      senderId: "me",
      text: "I'm great, thanks! How about you?",
      timestamp: new Date(Date.now() - 55 * 60 * 1000),
      status: "read",
    },
    {
      id: "3",
      chatId: "1",
      senderId: "1",
      text: "Doing well! Want to meet up tomorrow?",
      timestamp: new Date(Date.now() - 50 * 60 * 1000),
      status: "read",
    },
    {
      id: "4",
      chatId: "1",
      senderId: "me",
      text: "Sure! What time works for you?",
      timestamp: new Date(Date.now() - 45 * 60 * 1000),
      status: "read",
    },
    {
      id: "5",
      chatId: "1",
      senderId: "1",
      text: "How about 2 PM at the coffee shop?",
      timestamp: new Date(Date.now() - 10 * 60 * 1000),
      status: "delivered",
    },
    {
      id: "6",
      chatId: "1",
      senderId: "1",
      text: "See you tomorrow!",
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      status: "delivered",
    },
  ],
};

export function formatTimestamp(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "now";
  if (diffMins < 60) return `${diffMins}m`;
  if (diffHours < 24) return `${diffHours}h`;
  if (diffDays < 7) return `${diffDays}d`;
  
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function formatMessageTime(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function getContactById(id: string): Contact | undefined {
  return MOCK_CONTACTS.find((c) => c.id === id);
}
