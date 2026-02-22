'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Send } from 'lucide-react';
import Pusher from 'pusher-js';

interface Message {
  id: string;
  content: string;
  authorName: string;
  createdAt: string;
}

interface ChatAreaProps {
  groupId: string;
  memberName: string;
  initialMessages: Message[];
}

export default function ChatArea({ groupId, memberName, initialMessages }: ChatAreaProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const pusherRef = useRef<Pusher | null>(null);
  const channelRef = useRef<any>(null);

  // Initialize Pusher
  useEffect(() => {
    const pusherAppKey = process.env.NEXT_PUBLIC_PUSHER_APP_KEY;
    const pusherCluster = process.env.NEXT_PUBLIC_PUSHER_APP_CLUSTER;

    if (!pusherAppKey || !pusherCluster) {
      console.warn('Pusher credentials not configured, chat will not update in real-time');
      return;
    }

    try {
      pusherRef.current = new Pusher(pusherAppKey, {
        cluster: pusherCluster,
        authEndpoint: '/api/pusher/auth',
      });

      const channel = pusherRef.current.subscribe(`group-chat-${groupId}`);
      channelRef.current = channel;

      channel.bind('new-message', (data: Message) => {
        setMessages(prev => [...prev, data]);
      });

      channel.bind('pusher:subscription_error', (error: any) => {
        console.error('Pusher subscription error:', error);
      });

      return () => {
        if (pusherRef.current) {
          pusherRef.current.unsubscribe(`group-chat-${groupId}`);
        }
      };
    } catch (error) {
      console.error('Failed to initialize Pusher:', error);
    }
  }, [groupId]);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!input.trim()) {
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: input,
          groupId,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to send message');
      }

      // Optimistic update - message will also arrive via Pusher
      const data = await response.json();
      setMessages(prev => [...prev, data.message]);
      setInput('');
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to send message',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const formatTime = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      });
    } catch {
      return '';
    }
  };

  return (
    <Card className="flex flex-col h-[600px] overflow-hidden">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-center">
            <p className="text-muted-foreground">No messages yet. Start the conversation!</p>
          </div>
        ) : (
          messages.map((message) => (
            <div key={message.id} className="flex flex-col">
              <div className="flex items-baseline gap-2">
                <span className="font-medium text-sm text-foreground">
                  {message.authorName}
                </span>
                <span className="text-xs text-muted-foreground">
                  {formatTime(message.createdAt)}
                </span>
              </div>
              <p className="text-sm text-foreground break-words mt-1">
                {message.content}
              </p>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-border p-4 bg-muted/30">
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            disabled={isLoading}
            className="flex-1"
          />
          <Button 
            type="submit"
            disabled={isLoading || !input.trim()}
            size="sm"
            className="flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </Card>
  );
}
