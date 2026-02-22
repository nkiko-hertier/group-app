'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';

interface NavbarProps {
  session: {
    studentId: string;
    groupId: string;
    memberName: string;
  };
  onLogout: () => void;
}

export default function Navbar({ session, onLogout }: NavbarProps) {
  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-foreground">
          StudyHub
        </Link>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">
            {session.memberName}
          </span>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={onLogout}
            className="flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
}
