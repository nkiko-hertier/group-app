'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { X } from 'lucide-react';

interface AuthFormProps {
  onSuccess: (session: {
    studentId: string;
    groupId: string;
    memberName: string;
  }) => void;
  onClose: () => void;
}

export default function AuthForm({ onSuccess, onClose }: AuthFormProps) {
  const [step, setStep] = useState<'select' | 'join' | 'create'>('select');
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    groupId: '',
    password: '',
    memberName: '',
    groupName: '',
    description: '',
    adminName: '',
    createPassword: '',
  });
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleJoinGroup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.groupId || !formData.password || !formData.memberName) {
      toast({
        title: 'Error',
        description: 'Please fill in all fields',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/groups/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          groupId: formData.groupId,
          password: formData.password,
          memberName: formData.memberName,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to join group');
      }

      const data = await response.json();
      onSuccess({
        studentId: data.member.studentId,
        groupId: formData.groupId,
        memberName: formData.memberName,
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to join group',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateGroup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.groupName || !formData.createPassword || !formData.adminName) {
      toast({
        title: 'Error',
        description: 'Please fill in all required fields',
        variant: 'destructive',
      });
      return;
    }

    if (formData.createPassword.length < 4) {
      toast({
        title: 'Error',
        description: 'Password must be at least 4 characters',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/groups/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.groupName,
          description: formData.description,
          password: formData.createPassword,
          adminName: formData.adminName,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to create group');
      }

      const data = await response.json();
      onSuccess({
        studentId: data.member.studentId,
        groupId: data.group.id,
        memberName: formData.adminName,
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to create group',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-foreground">
              {step === 'select' ? 'Get Started' : step === 'join' ? 'Join Group' : 'Create Group'}
            </h2>
            <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
              <X className="w-5 h-5" />
            </button>
          </div>

          {step === 'select' && (
            <div className="space-y-3">
              <Button 
                onClick={() => setStep('join')} 
                className="w-full"
              >
                Join an Existing Group
              </Button>
              <Button 
                onClick={() => setStep('create')} 
                variant="outline"
                className="w-full"
              >
                Create a New Group
              </Button>
            </div>
          )}

          {step === 'join' && (
            <form onSubmit={handleJoinGroup} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Group Code
                </label>
                <Input
                  name="groupId"
                  placeholder="Enter group code or ID"
                  value={formData.groupId}
                  onChange={handleInputChange}
                  disabled={isLoading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Your Name
                </label>
                <Input
                  name="memberName"
                  placeholder="Enter your name"
                  value={formData.memberName}
                  onChange={handleInputChange}
                  disabled={isLoading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Group Password
                </label>
                <Input
                  name="password"
                  type="password"
                  placeholder="Enter group password"
                  value={formData.password}
                  onChange={handleInputChange}
                  disabled={isLoading}
                />
              </div>

              <div className="flex gap-3">
                <Button 
                  type="button"
                  variant="outline"
                  onClick={() => setStep('select')}
                  className="flex-1"
                  disabled={isLoading}
                >
                  Back
                </Button>
                <Button 
                  type="submit"
                  className="flex-1"
                  disabled={isLoading}
                >
                  {isLoading ? 'Joining...' : 'Join'}
                </Button>
              </div>
            </form>
          )}

          {step === 'create' && (
            <form onSubmit={handleCreateGroup} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Group Name
                </label>
                <Input
                  name="groupName"
                  placeholder="e.g., Biology 101 Study Group"
                  value={formData.groupName}
                  onChange={handleInputChange}
                  disabled={isLoading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Your Name
                </label>
                <Input
                  name="adminName"
                  placeholder="Enter your name"
                  value={formData.adminName}
                  onChange={handleInputChange}
                  disabled={isLoading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Group Password
                </label>
                <Input
                  name="createPassword"
                  type="password"
                  placeholder="Set group password (min. 4 chars)"
                  value={formData.createPassword}
                  onChange={handleInputChange}
                  disabled={isLoading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Description (Optional)
                </label>
                <textarea
                  name="description"
                  placeholder="Add a group description"
                  value={formData.description}
                  onChange={handleInputChange}
                  disabled={isLoading}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm resize-none"
                  rows={3}
                />
              </div>

              <div className="flex gap-3">
                <Button 
                  type="button"
                  variant="outline"
                  onClick={() => setStep('select')}
                  className="flex-1"
                  disabled={isLoading}
                >
                  Back
                </Button>
                <Button 
                  type="submit"
                  className="flex-1"
                  disabled={isLoading}
                >
                  {isLoading ? 'Creating...' : 'Create'}
                </Button>
              </div>
            </form>
          )}
        </div>
      </Card>
    </div>
  );
}
