'use client';

import * as React from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Bot, Loader2, Plus, Send, User as UserIcon } from 'lucide-react';
import { chatApi } from '@/lib/services';
import { getErrorMessage } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import type { ChatConversation } from '@/lib/types';

const SUGGESTIONS = [
  'Review my career goals for a backend role',
  'Build a 3-month DSA learning roadmap',
  'Suggest portfolio projects for a full-stack resume',
  'Give me tips for system design interviews',
];

export default function MentorPage() {
  const queryClient = useQueryClient();
  const [activeId, setActiveId] = React.useState<string | undefined>();
  const [input, setInput] = React.useState('');
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const { data: conversations } = useQuery({ queryKey: ['chats'], queryFn: chatApi.list });

  const { data: active } = useQuery({
    queryKey: ['chat', activeId],
    queryFn: () => chatApi.get(activeId as string),
    enabled: Boolean(activeId),
  });

  const send = useMutation({
    mutationFn: (message: string) => chatApi.send({ conversationId: activeId, message }),
    onSuccess: (conversation: ChatConversation) => {
      setActiveId(conversation.id);
      queryClient.setQueryData(['chat', conversation.id], conversation);
      void queryClient.invalidateQueries({ queryKey: ['chats'] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  React.useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [active?.messages.length, send.isPending]);

  const onSend = (message: string) => {
    if (!message.trim()) return;
    setInput('');
    send.mutate(message);
  };

  const messages = active?.messages ?? [];

  return (
    <div className="flex h-[calc(100vh-9rem)] gap-4">
      {/* Conversations sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col rounded-xl border bg-card md:flex">
        <div className="p-3">
          <Button variant="gradient" className="w-full" onClick={() => setActiveId(undefined)}>
            <Plus className="h-4 w-4" /> New chat
          </Button>
        </div>
        <div className="flex-1 space-y-1 overflow-y-auto p-2">
          {conversations?.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveId(c.id)}
              className={cn(
                'w-full truncate rounded-lg px-3 py-2 text-left text-sm transition-colors',
                activeId === c.id ? 'bg-accent text-foreground' : 'text-muted-foreground hover:bg-accent/60',
              )}
            >
              {c.title}
            </button>
          ))}
        </div>
      </aside>

      {/* Chat area */}
      <div className="flex flex-1 flex-col rounded-xl border bg-card">
        <div className="flex items-center gap-2 border-b p-4">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-gradient text-white">
            <Bot className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold">AI Career Mentor</p>
            <p className="text-xs text-muted-foreground">Resume reviews, roadmaps, interview tips</p>
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4">
          {messages.length === 0 && !send.isPending && (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-primary">
                <Bot className="h-7 w-7" />
              </span>
              <h3 className="mt-4 font-semibold">How can I help you prepare?</h3>
              <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                Ask anything about your career, resume or interview prep.
              </p>
              <div className="mt-5 grid w-full max-w-lg gap-2 sm:grid-cols-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => onSend(s)}
                    className="rounded-lg border bg-background p-3 text-left text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m) => (
            <div key={m.id} className={cn('flex gap-3', m.role === 'user' && 'flex-row-reverse')}>
              <span
                className={cn(
                  'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
                  m.role === 'user' ? 'bg-secondary' : 'bg-brand-gradient text-white',
                )}
              >
                {m.role === 'user' ? <UserIcon className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
              </span>
              <div
                className={cn(
                  'max-w-[75%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm',
                  m.role === 'user' ? 'bg-brand-gradient text-white' : 'bg-accent',
                )}
              >
                {m.content}
              </div>
            </div>
          ))}

          {send.isPending && (
            <div className="flex gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient text-white">
                <Bot className="h-4 w-4" />
              </span>
              <div className="flex items-center gap-1 rounded-2xl bg-accent px-4 py-3">
                <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground" />
              </div>
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSend(input);
          }}
          className="flex gap-2 border-t p-4"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask your AI mentor..."
            disabled={send.isPending}
          />
          <Button type="submit" variant="gradient" size="icon" disabled={send.isPending || !input.trim()}>
            {send.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </Button>
        </form>
      </div>
    </div>
  );
}
