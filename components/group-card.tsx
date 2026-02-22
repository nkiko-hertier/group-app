'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users } from 'lucide-react';

interface GroupCardProps {
  group: {
    id: string;
    name: string;
    description: string | null;
    memberCount: number;
    maxMembers: number;
    studentCode: string;
  };
}

export default function GroupCard({ group }: GroupCardProps) {
  const isFull = group.memberCount >= group.maxMembers;

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-2">{group.name}</h3>
        {group.description && (
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {group.description}
          </p>
        )}
        
        <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
          <Users className="w-4 h-4" />
          <span>
            {group.memberCount}/{group.maxMembers} members
          </span>
        </div>

        <div className="mb-4 p-2 bg-muted rounded text-sm font-mono text-muted-foreground">
          Code: {group.studentCode}
        </div>

        <Link href={`/groups/${group.id}`}>
          <Button 
            className="w-full"
            disabled={isFull}
          >
            {isFull ? 'Group Full' : 'View Group'}
          </Button>
        </Link>
      </div>
    </Card>
  );
}
