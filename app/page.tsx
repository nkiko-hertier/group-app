'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import Navbar from '@/components/navbar';
import GroupCard from '@/components/group-card';
import AuthForm from '@/components/auth-form';

interface Group {
  id: string;
  name: string;
  description: string | null;
  memberCount: number;
  maxMembers: number;
  studentCode: string;
}

interface Session {
  studentId: string;
  groupId: string;
  memberName: string;
}

export default function Home() {
  const [session, setSession] = useState<Session | null>(null);
  const [groups, setGroups] = useState<Group[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAuthForm, setShowAuthForm] = useState(false);
  const { toast } = useToast();

  // Check session on mount
  useEffect(() => {
    const checkSession = async () => {
      try {
        const response = await fetch('/api/auth/session');
        if (response.ok) {
          const data = await response.json();
          setSession(data.session);
        }
      } catch (error) {
        console.error('Failed to check session:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkSession();
  }, []);

  // Fetch groups
  useEffect(() => {
    const fetchGroups = async () => {
      try {
        const response = await fetch('/api/groups');
        if (response.ok) {
          const data = await response.json();
          setGroups(data.groups);
        }
      } catch (error) {
        console.error('Failed to fetch groups:', error);
        toast({
          title: 'Error',
          description: 'Failed to load study groups',
          variant: 'destructive',
        });
      }
    };

    fetchGroups();
  }, [toast]);

  const handleLogout = async () => {
    try {
      const response = await fetch('/api/auth/logout', { method: 'POST' });
      if (response.ok) {
        setSession(null);
        toast({
          title: 'Logged out',
          description: 'You have been successfully logged out',
        });
      }
    } catch (error) {
      console.error('Logout failed:', error);
      toast({
        title: 'Error',
        description: 'Failed to logout',
        variant: 'destructive',
      });
    }
  };

  const handleAuthSuccess = (newSession: Session) => {
    setSession(newSession);
    setShowAuthForm(false);
    toast({
      title: 'Welcome!',
      description: `Successfully joined the group`,
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (session) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar session={session} onLogout={handleLogout} />
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-3xl font-bold text-foreground">My Study Groups</h1>
              <Link href="/groups/create">
                <Button>Create Group</Button>
              </Link>
            </div>

            {groups.length === 0 ? (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground mb-4">No study groups available yet</p>
                <Link href="/groups/create">
                  <Button>Create the First Group</Button>
                </Link>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {groups.map((group) => (
                  <GroupCard key={group.id} group={group} />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-foreground">StudyHub</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Collaborate with Your Study Group
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Create or join study groups and collaborate in real-time with your classmates
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card className="p-8">
              <h3 className="text-xl font-semibold text-foreground mb-4">Available Groups</h3>
              <div className="space-y-3 mb-6">
                {groups.slice(0, 3).map((group) => (
                  <div key={group.id} className="p-3 bg-muted rounded-lg">
                    <p className="font-medium text-foreground">{group.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {group.memberCount}/{group.maxMembers} members
                    </p>
                  </div>
                ))}
              </div>
              {groups.length === 0 && (
                <p className="text-muted-foreground text-sm">No groups yet</p>
              )}
            </Card>

            <Card className="p-8">
              <h3 className="text-xl font-semibold text-foreground mb-4">Get Started</h3>
              <div className="space-y-3">
                <Button 
                  onClick={() => setShowAuthForm(true)} 
                  className="w-full"
                >
                  Join a Group
                </Button>
                <Link href="/groups/create" className="block">
                  <Button variant="outline" className="w-full">
                    Create a Group
                  </Button>
                </Link>
              </div>
            </Card>
          </div>

          {showAuthForm && (
            <AuthForm 
              onSuccess={handleAuthSuccess}
              onClose={() => setShowAuthForm(false)}
            />
          )}
        </div>
      </main>
    </div>
  );
}
