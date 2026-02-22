'use client';

import { Card } from '@/components/ui/card';
import { Users } from 'lucide-react';

interface Member {
  id: string;
  name: string;
  studentId: string;
  joinedAt: string;
}

interface MembersListProps {
  members: Member[];
  maxMembers: number;
}

export default function MembersList({ members, maxMembers }: MembersListProps) {
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: 'numeric'
      });
    } catch {
      return '';
    }
  };

  return (
    <Card className="p-4 sticky top-4">
      <div className="flex items-center gap-2 mb-4">
        <Users className="w-5 h-5 text-foreground" />
        <h3 className="font-semibold text-foreground">
          Members ({members.length}/{maxMembers})
        </h3>
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {members.length === 0 ? (
          <p className="text-sm text-muted-foreground">No members yet</p>
        ) : (
          members.map((member) => (
            <div key={member.id} className="p-2 bg-muted rounded">
              <p className="text-sm font-medium text-foreground truncate">
                {member.name}
              </p>
              <p className="text-xs text-muted-foreground">
                ID: {member.studentId}
              </p>
              <p className="text-xs text-muted-foreground">
                Joined: {formatDate(member.joinedAt)}
              </p>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
