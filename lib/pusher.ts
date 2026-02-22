import Pusher from 'pusher';

export const pusher = new Pusher({
  appId: process.env.PUSHER_APP_ID || '',
  key: process.env.NEXT_PUBLIC_PUSHER_APP_KEY || '',
  secret: process.env.PUSHER_APP_SECRET || '',
  cluster: process.env.PUSHER_APP_CLUSTER || '',
  useTLS: true,
});

export const CHANNEL_PREFIX = 'group-chat-';

export function getGroupChannel(groupId: string): string {
  return `${CHANNEL_PREFIX}${groupId}`;
}

export async function broadcastMessage(
  groupId: string,
  event: string,
  data: any
) {
  const channel = getGroupChannel(groupId);
  await pusher.trigger(channel, event, data);
}
