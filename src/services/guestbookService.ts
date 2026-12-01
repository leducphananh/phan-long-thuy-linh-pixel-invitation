import { getSupabaseClient } from '../lib/supabase';

export type GuestbookRelationship =
  | 'friend'
  | 'colleague'
  | 'family'
  | 'relative'
  | 'other';

export interface GuestbookEntry {
  id: string;
  created_at: string;
  name: string;
  message: string;
  relationship: GuestbookRelationship;
  avatar_color: string;
  likes_count: number;
}

const LOCAL_GUESTBOOK_KEY = 'pixel_wedding_guestbook_v1';

const SAMPLE_WISHES: GuestbookEntry[] = [
  {
    id: 'seed-1',
    created_at: '2026-11-28T09:30:00+07:00',
    name: 'Nguyễn Minh Tuấn & Nhóm bạn Đại học',
    message:
      'Chúc hai bạn trăm năm hạnh phúc, đầu bạc răng long! Chúc cho tổ ấm nhỏ luôn tràn ngập tiếng cười và yêu thương.',
    relationship: 'friend',
    avatar_color: '#F7B2C4',
    likes_count: 12,
  },
  {
    id: 'seed-2',
    created_at: '2026-11-29T14:15:00+07:00',
    name: 'Chị Thảo & Gia đình',
    message:
      'Mừng ngày vui của hai em! Chúc hai em luôn đồng hành, thấu hiểu và sẻ chia mọi niềm vui nỗi buồn trong cuộc sống hôn nhân.',
    relationship: 'family',
    avatar_color: '#F6A97A',
    likes_count: 8,
  },
  {
    id: 'seed-3',
    created_at: '2026-11-30T11:00:00+07:00',
    name: 'Đức Huy - Team Công Nghệ',
    message:
      'Chúc mừng anh Phan Long và chị Thuỳ Linh! Đám cưới thật dễ thương, chúc hai bạn trăm năm hạnh phúc và sớm đón thiên thần nhỏ nhé!',
    relationship: 'colleague',
    avatar_color: '#9DC09A',
    likes_count: 15,
  },
  {
    id: 'seed-4',
    created_at: '2026-12-01T08:45:00+07:00',
    name: 'Cô Bảy & Chú Hùng',
    message:
      'Chúc hai cháu trăm năm tình viên mãn, bạc đầu nghĩa phu thê. Gia đình hai bên luôn tự hào về hai cháu.',
    relationship: 'relative',
    avatar_color: '#C8B6E2',
    likes_count: 6,
  },
];

const AVATAR_PALETTE = ['#F7B2C4', '#F6A97A', '#9DC09A', '#C8B6E2', '#9ECAE8'];

function readLocalWishes(): GuestbookEntry[] {
  if (typeof window === 'undefined') return SAMPLE_WISHES;
  try {
    const raw = window.localStorage.getItem(LOCAL_GUESTBOOK_KEY);
    if (!raw) {
      window.localStorage.setItem(LOCAL_GUESTBOOK_KEY, JSON.stringify(SAMPLE_WISHES));
      return SAMPLE_WISHES;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as GuestbookEntry[]) : SAMPLE_WISHES;
  } catch {
    return SAMPLE_WISHES;
  }
}

function writeLocalWishes(entries: GuestbookEntry[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCAL_GUESTBOOK_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota errors
  }
}

export async function fetchGuestbook(): Promise<{
  data: GuestbookEntry[];
  mode: 'supabase' | 'local';
}> {
  const client = getSupabaseClient();

  if (client) {
    try {
      const { data, error } = await client
        .from('guestbook')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100);

      if (!error && data) {
        return { data: data as GuestbookEntry[], mode: 'supabase' };
      }
    } catch {
      // Fall back to local storage
    }
  }

  return { data: readLocalWishes(), mode: 'local' };
}

export async function submitGuestbookWish(params: {
  name: string;
  message: string;
  relationship: GuestbookRelationship;
}): Promise<{
  success: boolean;
  entry: GuestbookEntry;
  mode: 'supabase' | 'local';
}> {
  const cleanName = params.name.trim();
  const cleanMessage = params.message.trim();
  const avatarColor = AVATAR_PALETTE[Math.floor(Math.random() * AVATAR_PALETTE.length)];
  const client = getSupabaseClient();

  if (client) {
    try {
      const { data, error } = await client
        .from('guestbook')
        .insert([
          {
            name: cleanName,
            message: cleanMessage,
            relationship: params.relationship,
            avatar_color: avatarColor,
            likes_count: 0,
          },
        ])
        .select()
        .single();

      if (!error && data) {
        return { success: true, entry: data as GuestbookEntry, mode: 'supabase' };
      }
    } catch {
      // Fall back to local storage
    }
  }

  const localEntry: GuestbookEntry = {
    id: `wish-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    created_at: new Date().toISOString(),
    name: cleanName,
    message: cleanMessage,
    relationship: params.relationship,
    avatar_color: avatarColor,
    likes_count: 0,
  };

  const next = [localEntry, ...readLocalWishes()];
  writeLocalWishes(next);
  return { success: true, entry: localEntry, mode: 'local' };
}

export async function likeGuestbookWish(id: string): Promise<void> {
  const client = getSupabaseClient();

  if (client && !id.startsWith('seed-') && !id.startsWith('wish-')) {
    try {
      const { error: rpcError } = await client.rpc('increment_guestbook_like', {
        entry_id: id,
      });
      if (!rpcError) return;

      const { data } = await client
        .from('guestbook')
        .select('likes_count')
        .eq('id', id)
        .single();
      if (data) {
        await client
          .from('guestbook')
          .update({ likes_count: (data.likes_count || 0) + 1 })
          .eq('id', id);
        return;
      }
    } catch {
      // Fall back to local storage
    }
  }

  const current = readLocalWishes();
  const updated = current.map((entry) =>
    entry.id === id ? { ...entry, likes_count: (entry.likes_count || 0) + 1 } : entry
  );
  writeLocalWishes(updated);
}

export function subscribeGuestbookRealtime(
  onInsert?: (entry: GuestbookEntry) => void,
  onUpdate?: (entry: GuestbookEntry) => void
): () => void {
  const client = getSupabaseClient();
  if (!client) return () => {};

  const channelId = `guestbook-realtime-${Math.random().toString(36).slice(2, 9)}`;
  const channel = client
    .channel(channelId)
    .on(
      'postgres_changes',
      { event: 'INSERT', schema: 'public', table: 'guestbook' },
      (payload) => {
        if (payload.new && onInsert) {
          onInsert(payload.new as GuestbookEntry);
        }
      }
    )
    .on(
      'postgres_changes',
      { event: 'UPDATE', schema: 'public', table: 'guestbook' },
      (payload) => {
        if (payload.new && onUpdate) {
          onUpdate(payload.new as GuestbookEntry);
        }
      }
    )
    .subscribe();

  return () => {
    try {
      client.removeChannel(channel);
    } catch {
      // Ignore cleanup error
    }
  };
}
