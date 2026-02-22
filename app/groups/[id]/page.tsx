'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Navbar from '@/components/navbar';
import ChatArea from '@/components/chat-area';
import MembersList from '@/components/members-list';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

interface Session {
  studentId: string;
  groupId: string;
  memberName: string;
}

interface GroupData {
  id: string;
  name: string;
  description: string | null;
  maxMembers: number;
  members: Array<{
    id: string;
    name: string;
    studentId: string;
    joinedAt: string;
  }>;
  messages: Array<{
    id: string;
    content: string;
    authorName: string;
    createdAt: string;
  }>;
  memberCount: number;
}

export default function GroupDetail() {
  const params = useParams();
  const router = useRouter();
  const groupId = params.id as string;
  
  const [session, setSession] = useState<Session | null>(null);
  const [group, setGroup] = useState<GroupData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isJoinedGroup, setIsJoinedGroup] = useState(false);
  const { toast } = useToast();

  // Check session and fetch group
  useEffect(() => {
    const checkSessionAndFetchGroup = async () => {
      try {
        // Check session
        const sessionResponse = await fetch('/api/auth/session');
        if (sessionResponse.ok) {
          const sessionData = await sessionResponse.json();
          if (sessionData.session) {
            setSession(sessionData.session);
            
            // Check if user is in this group
            if (sessionData.session.groupId === groupId) {
              setIsJoinedGroup(true);
            }
          }
        }

        // Fetch group data
        const groupResponse = await fetch(`/api/groups/${groupId}`);
        if (groupResponse.ok) {
          const groupData = await groupResponse.json();
          setGroup(groupData);
        } else {
          throw new Error('Group not found');
        }
      } catch (error) {
        console.error('Failed to load group:', error);
        toast({
          title: 'Error',
          description: 'Failed to load group',
          variant: 'destructive',
        });
      } finally {
        setIsLoading(false);
      }
    };

    checkSessionAndFetchGroup();
  }, [groupId, toast]);

  const handleLogout = async () => {
    try {
      const response = await fetch('/api/auth/logout', { method: 'POST' });
      if (response.ok) {
        setSession(null);
        router.push('/');
        toast({
          title: 'Logged out',
          description: 'You have been successfully logged out',
        });
      }
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading group...</p>
        </div>
      </div>
    );
  }

  if (!group) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Group not found</h1>
          <Button onClick={() => router.push('/')}>
            Go back home
          </Button>
        </div>
      </div>
    );
  }

  if (!isJoinedGroup) {
    return (
      <div className="min-h-screen bg-background">
        {session && <Navbar session={session} onLogout={handleLogout} />}
        <div className="flex items-center justify-center min-h-screen px-4">
          <div className="text-center max-w-md">
            <h1 className="text-2xl font-bold text-foreground mb-2">{group.name}</h1>
            <p className="text-muted-foreground mb-6">
              You need to join this group to view the chat and members.
            </p>
            <Button onClick={() => router.push('/')}>
              Back to home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {session && <Navbar session={session} onLogout={handleLogout} />}
      
      <div className="container mx-auto px-4 py-6">
        <div className="mb-6 flex items-center gap-4">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => router.push('/')}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <h1 className="text-3xl font-bold text-foreground">{group.name}</h1>
        </div>

        {group.description && (
          <p className="text-muted-foreground mb-6">{group.description}</p>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            {session && (
              <ChatArea 
                groupId={groupId} 
                memberName={session.memberName}
                initialMessages={group.messages}
              />
            )}
          </div>
          
          <div>
            <MembersList members={group.members} maxMembers={group.maxMembers} />
          </div>
        </div>
      </div>
    </div>
  );
}
