"use client";

import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

const teamMembers = [
  { name: "Alex", avatar: "https://i.pravatar.cc/48?u=alex" },
  { name: "Blake", avatar: "https://i.pravatar.cc/48?u=blake" },
  { name: "Casey", avatar: "https://i.pravatar.cc/48?u=casey" },
  { name: "Dana", avatar: "https://i.pravatar.cc/48?u=dana" },
  { name: "Ellis", avatar: "https://i.pravatar.cc/48?u=ellis" },
  { name: "Finley", avatar: "https://i.pravatar.cc/48?u=finley" },
  { name: "Gray", avatar: "https://i.pravatar.cc/48?u=gray" },
  { name: "Harper", avatar: "https://i.pravatar.cc/48?u=harper" },
  { name: "Indigo", avatar: "https://i.pravatar.cc/48?u=indigo" },
  { name: "Jordan", avatar: "https://i.pravatar.cc/48?u=jordan" },
  { name: "Kelly", avatar: "https://i.pravatar.cc/48?u=kelly" },
  { name: "Logan", avatar: "https://i.pravatar.cc/48?u=logan" },
  { name: "Morgan", avatar: "https://i.pravatar.cc/48?u=morgan" },
  { name: "Noah", avatar: "https://i.pravatar.cc/48?u=noah" },
  { name: "Oakley", avatar: "https://i.pravatar.cc/48?u=oakley" },
];

export function TeamAvatars() {
  return (
    <div className="flex items-center -space-x-2">
      {teamMembers.map((member, index) => (
        <Avatar
          key={member.name}
          className="size-10 border-2 border-background ring-0"
          style={{ zIndex: teamMembers.length - index }}
        >
          <AvatarImage src={member.avatar} alt={member.name} />
          <AvatarFallback className="bg-card text-foreground text-xs">
            {member.name.slice(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>
      ))}
    </div>
  );
}
