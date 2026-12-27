import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { BEAUTY_PRODUCTS, BRANCH_LOCATIONS, type ProductItem } from '../data/brand';
import { branchLabel } from '../lib/booking';
import { supabase } from '../lib/supabase';
import { tr } from '../lib/i18n';

export interface CartItem {
  productId: string;
  name: string;
  category: ProductItem['category'];
  subtitle: string;
  imageSrc: string;
  branchAvailability: string;
  quantity: number;
}

export interface ClientReservationRecord {
  id: string;
  createdAt: string;
  type: 'bag' | 'appointment' | 'product';
  branchId: string;
  branchName: string;
  summary: string;
  items?: Array<{ productId: string; name: string; quantity: number; price?: string }>;
}

export interface ReservationInput extends Omit<ClientReservationRecord, 'id' | 'createdAt'> {
  customerName: string;
  phone: string;
  notes?: string;
  preferredDate?: string;
  timeWindow?: string;
}

export interface ClientProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  preferredBranchId: string;
  createdAt: string;
}

interface RegisterInput {
  fullName: string;
  email: string;
  phone: string;
  preferredBranchId: string;
  password: string;
}

interface LoginInput {
  email: string;
  password: string;
}

interface UpdateProfileInput {
  fullName: string;
  phone: string;
  preferredBranchId: string;
}

type ActionResult = { ok: true } | { ok: false; error: string };
type RegisterResult = { ok: true; needsEmailConfirmation: boolean } | { ok: false; error: string };

interface ClientStoreContextValue {
  cartItems: CartItem[];
  cartCount: number;
  addToCart: (product: ProductItem, quantity?: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  currentUser: ClientProfile | null;
  reservations: ClientReservationRecord[];
  registerAccount: (input: RegisterInput) => Promise<RegisterResult>;
  loginAccount: (input: LoginInput) => Promise<ActionResult>;
  logoutAccount: () => Promise<void>;
  updateProfile: (input: UpdateProfileInput) => Promise<ActionResult>;
  /** Resolves to true when the reservation was stored in the database. */
  recordReservation: (entry: ReservationInput) => Promise<boolean>;
}

const GUEST_CART_KEY = 'afropinas_cart_guest_v1';
const GUEST_RESERVATIONS_KEY = 'afropinas_reservations_guest_v1';
// Functions, so that the message follows the language chosen on the page.
const ACCOUNTS_UNAVAILABLE = () =>
  tr('Client accounts are temporarily unavailable. You can still book as a guest.');
const GENERIC_ERROR = () => tr('Something went wrong. Please check your connection and try again.');

const ClientStoreContext = createContext<ClientStoreContextValue | null>(null);

function safeReadJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteJson<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private browsing errors gracefully
  }
}

function sanitizeCartItems(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  const validIds = new Set(BEAUTY_PRODUCTS.map((p) => p.id));
  const result: CartItem[] = [];

  for (const entry of raw) {
    if (!entry || typeof entry !== 'object') continue;
    const item = entry as Partial<CartItem>;
    if (!item.productId || !validIds.has(item.productId)) continue;
    const catalogItem = BEAUTY_PRODUCTS.find((p) => p.id === item.productId);
    if (!catalogItem) continue;
    const qty = typeof item.quantity === 'number' && Number.isFinite(item.quantity)
      ? Math.max(1, Math.min(10, Math.round(item.quantity)))
      : 1;
    result.push({
      productId: catalogItem.id,
      name: catalogItem.name,
      category: catalogItem.category,
      subtitle: catalogItem.subtitle,
      imageSrc: catalogItem.imageSrc,
      branchAvailability: catalogItem.branchAvailability,
      quantity: qty,
    });
  }
  return result;
}

function mergeCartLists(base: CartItem[], incoming: CartItem[]): CartItem[] {
  const map = new Map<string, CartItem>();
  for (const item of base) {
    map.set(item.productId, { ...item });
  }
  for (const item of incoming) {
    const existing = map.get(item.productId);
    if (existing) {
      map.set(item.productId, {
        ...existing,
        quantity: Math.min(10, existing.quantity + item.quantity),
      });
    } else {
      map.set(item.productId, { ...item });
    }
  }
  return Array.from(map.values());
}

function toBranchId(value: unknown): string {
  return (BRANCH_LOCATIONS.find((branch) => branch.id === value) ?? BRANCH_LOCATIONS[0]).id;
}

// The database only accepts the three English names. The French ones are
// translated; any other slot typed in the admin area stays in the summary.
const TIME_WINDOWS: Record<string, string> = {
  Morning: 'Morning',
  Afternoon: 'Afternoon',
  Evening: 'Evening',
  Matin: 'Morning',
  'Après-midi': 'Afternoon',
  Soir: 'Evening',
};

function storedTimeWindow(slot: string | undefined): string | null {
  return (slot && TIME_WINDOWS[slot]) || null;
}

function getBranchName(branchId: string): string {
  const branch = BRANCH_LOCATIONS.find((item) => item.id === branchId);
  return branch ? branchLabel(branch) : branchId;
}

function readGuestCart(): CartItem[] {
  return sanitizeCartItems(safeReadJson(GUEST_CART_KEY, []));
}

function readGuestReservations(): ClientReservationRecord[] {
  return safeReadJson<ClientReservationRecord[]>(GUEST_RESERVATIONS_KEY, []);
}

async function saveRemoteCart(userId: string, items: CartItem[]): Promise<void> {
  if (!supabase) return;
  if (items.length > 0) {
    const { error } = await supabase.from('cart_items').upsert(
      items.map((item) => ({
        user_id: userId,
        product_id: item.productId,
        quantity: item.quantity,
      })),
    );
    if (error) {
      console.error('Could not save the beauty bag:', error.message);
      return;
    }
  }
  let removal = supabase.from('cart_items').delete().eq('user_id', userId);
  if (items.length > 0) {
    removal = removal.not('product_id', 'in', `(${items.map((i) => i.productId).join(',')})`);
  }
  const { error } = await removal;
  if (error) console.error('Could not update the beauty bag:', error.message);
}

interface CartState {
  // Null while the bag belongs to a guest and is kept in this browser.
  ownerId: string | null;
  items: CartItem[];
}

interface AuthUser {
  id: string;
  email: string;
  createdAt: string;
  metadata: Record<string, unknown>;
}

export function ClientStoreProvider({ children }: { children: ReactNode }) {
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [currentUser, setCurrentUser] = useState<ClientProfile | null>(null);
  const [cart, setCart] = useState<CartState>(() => ({ ownerId: null, items: readGuestCart() }));
  const [reservations, setReservations] =
    useState<ClientReservationRecord[]>(readGuestReservations);
  const cartItems = cart.items;
  const cartSaveQueue = useRef<Promise<void>>(Promise.resolve());

  const setCartItems = useCallback((update: (prev: CartItem[]) => CartItem[]) => {
    setCart((prev) => ({ ...prev, items: update(prev.items) }));
  }, []);

  useEffect(() => {
    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      const user = session?.user;
      // Keep the same object for the same user, so token refreshes do not reload data.
      setAuthUser((prev) => {
        if (!user) return null;
        if (prev?.id === user.id) return prev;
        return {
          id: user.id,
          email: user.email ?? '',
          createdAt: user.created_at,
          metadata: user.user_metadata,
        };
      });
    });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!supabase || !authUser) {
      setCurrentUser(null);
      setCart((prev) => (prev.ownerId ? { ownerId: null, items: readGuestCart() } : prev));
      setReservations(readGuestReservations());
      return;
    }

    let cancelled = false;
    const client = supabase;

    const load = async () => {
      const [profile, bag, history] = await Promise.all([
        client
          .from('profiles')
          .select('full_name, phone, preferred_branch_id')
          .eq('id', authUser.id)
          .maybeSingle(),
        client.from('cart_items').select('product_id, quantity').eq('user_id', authUser.id),
        client
          .from('reservations')
          .select('id, created_at, type, branch_id, summary, items')
          .eq('user_id', authUser.id)
          .order('created_at', { ascending: false })
          .limit(20),
      ]);
      if (cancelled) return;

      setCurrentUser({
        id: authUser.id,
        email: authUser.email,
        createdAt: authUser.createdAt,
        fullName: profile.data?.full_name ?? String(authUser.metadata.full_name ?? ''),
        phone: profile.data?.phone ?? String(authUser.metadata.phone ?? ''),
        preferredBranchId: toBranchId(
          profile.data?.preferred_branch_id ?? authUser.metadata.preferred_branch_id,
        ),
      });

      if (bag.data) {
        const saved = sanitizeCartItems(
          bag.data.map((row) => ({ productId: row.product_id, quantity: row.quantity })),
        );
        // Keep the items that were added before signing in.
        setCart((prev) => ({
          ownerId: authUser.id,
          items: prev.ownerId ? saved : mergeCartLists(saved, prev.items),
        }));
      }

      setReservations(
        (history.data ?? []).map((row) => ({
          id: row.id,
          createdAt: row.created_at,
          type: row.type,
          branchId: row.branch_id,
          branchName: getBranchName(row.branch_id),
          summary: row.summary,
          items: row.items ?? undefined,
        })),
      );
    };

    load().catch((error: unknown) => console.error('Could not load the account:', error));
    return () => {
      cancelled = true;
    };
  }, [authUser]);

  useEffect(() => {
    const { ownerId, items } = cart;
    if (!ownerId) {
      safeWriteJson(GUEST_CART_KEY, items);
      return;
    }
    safeWriteJson(GUEST_CART_KEY, []);
    // Save one change at a time, so an older bag never overwrites a newer one.
    cartSaveQueue.current = cartSaveQueue.current
      .then(() => saveRemoteCart(ownerId, items))
      .catch((error: unknown) => console.error('Could not save the beauty bag:', error));
  }, [cart]);

  const addToCart = useCallback((product: ProductItem, quantity = 1) => {
    const safeQty = Math.max(1, Math.min(10, Math.round(quantity)));
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.productId === product.id);
      if (existingIndex === -1) {
        return [
          ...prev,
          {
            productId: product.id,
            name: product.name,
            category: product.category,
            subtitle: product.subtitle,
            imageSrc: product.imageSrc,
            branchAvailability: product.branchAvailability,
            quantity: safeQty,
          },
        ];
      }
      return prev.map((item, idx) =>
        idx === existingIndex
          ? { ...item, quantity: Math.min(10, item.quantity + safeQty) }
          : item,
      );
    });
  }, [setCartItems]);

  const updateCartQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCartItems((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    const clamped = Math.min(10, Math.round(quantity));
    setCartItems((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: clamped } : item,
      ),
    );
  }, [setCartItems]);

  const removeFromCart = useCallback((productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.productId !== productId));
  }, [setCartItems]);

  const clearCart = useCallback(() => {
    setCartItems(() => []);
  }, [setCartItems]);

  const registerAccount = useCallback(
    async (input: RegisterInput): Promise<RegisterResult> => {
      const cleanName = input.fullName.trim();
      const cleanEmail = input.email.trim().toLowerCase();
      const cleanPhone = input.phone.trim();
      const digitsOnly = cleanPhone.replace(/\D/g, '');
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (cleanName.length < 2) {
        return { ok: false, error: tr('Please enter your full name (at least 2 characters).') };
      }
      if (!emailPattern.test(cleanEmail)) {
        return { ok: false, error: tr('Please enter a valid email address.') };
      }
      if (digitsOnly.length < 10 || digitsOnly.length > 15) {
        return {
          ok: false,
          error: tr('Please enter a valid 10–15 digit phone or WhatsApp number.'),
        };
      }
      if (input.password.length < 6) {
        return { ok: false, error: tr('Password must be at least 6 characters.') };
      }

      if (!supabase) return { ok: false, error: ACCOUNTS_UNAVAILABLE() };

      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password: input.password,
        options: {
          emailRedirectTo: window.location.origin,
          data: {
            full_name: cleanName,
            phone: cleanPhone,
            preferred_branch_id: input.preferredBranchId,
          },
        },
      });
      if (error) {
        if (error.code === 'user_already_exists') {
          return {
            ok: false,
            error: tr('An account with this email already exists. Please sign in instead.'),
          };
        }
        if (error.code === 'weak_password') {
          return { ok: false, error: tr('Please choose a stronger password.') };
        }
        console.error('Sign-up failed:', error.message);
        return { ok: false, error: GENERIC_ERROR() };
      }
      return { ok: true, needsEmailConfirmation: !data.session };
    },
    [],
  );

  const loginAccount = useCallback(
    async (input: LoginInput): Promise<ActionResult> => {
      const cleanEmail = input.email.trim().toLowerCase();
      if (!cleanEmail || !input.password) {
        return { ok: false, error: tr('Please enter both your email and password.') };
      }

      if (!supabase) return { ok: false, error: ACCOUNTS_UNAVAILABLE() };

      const { error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password: input.password,
      });
      if (!error) return { ok: true };
      if (error.code === 'invalid_credentials') {
        return { ok: false, error: tr('Invalid email or password.') };
      }
      if (error.code === 'email_not_confirmed') {
        return { ok: false, error: tr('Please confirm your email address first, then sign in.') };
      }
      console.error('Sign-in failed:', error.message);
      return { ok: false, error: GENERIC_ERROR() };
    },
    [],
  );

  const logoutAccount = useCallback(async () => {
    // Let pending bag changes finish while the session is still valid.
    await cartSaveQueue.current;
    await supabase?.auth.signOut({ scope: 'local' });
  }, []);

  const updateProfile = useCallback(
    async (input: UpdateProfileInput): Promise<ActionResult> => {
      if (!supabase || !currentUser) {
        return { ok: false, error: tr('You must be signed in to update your profile.') };
      }
      const cleanName = input.fullName.trim();
      const cleanPhone = input.phone.trim();
      const digitsOnly = cleanPhone.replace(/\D/g, '');

      if (cleanName.length < 2) {
        return { ok: false, error: tr('Please enter your full name (at least 2 characters).') };
      }
      if (digitsOnly.length < 10 || digitsOnly.length > 15) {
        return {
          ok: false,
          error: tr('Please enter a valid 10–15 digit phone or WhatsApp number.'),
        };
      }

      const { error } = await supabase
        .from('profiles')
        .update({
          full_name: cleanName,
          phone: cleanPhone,
          preferred_branch_id: input.preferredBranchId,
        })
        .eq('id', currentUser.id);
      if (error) {
        console.error('Could not save the profile:', error.message);
        return { ok: false, error: GENERIC_ERROR() };
      }

      setCurrentUser((prev) =>
        prev
          ? {
              ...prev,
              fullName: cleanName,
              phone: cleanPhone,
              preferredBranchId: input.preferredBranchId,
            }
          : null,
      );
      return { ok: true };
    },
    [currentUser],
  );

  const recordReservation = useCallback(
    async (entry: ReservationInput): Promise<boolean> => {
      const id = crypto.randomUUID();
      let saved = false;
      if (supabase) {
        // Without an answer, the visitor is offered WhatsApp instead of waiting for ever.
        const controller = new AbortController();
        const timer = window.setTimeout(() => controller.abort(), 15000);
        const { error } = await supabase.from('reservations').insert({
          id,
          user_id: authUser?.id ?? null,
          type: entry.type,
          branch_id: entry.branchId,
          customer_name: entry.customerName,
          phone: entry.phone,
          summary: entry.summary,
          preferred_date: entry.preferredDate ?? null,
          time_window: storedTimeWindow(entry.timeWindow),
          items: entry.items ?? null,
          notes: entry.notes || null,
        }).abortSignal(controller.signal);
        window.clearTimeout(timer);
        if (error) console.error('Could not save the reservation:', error.message);
        saved = !error;
      }

      const record: ClientReservationRecord = {
        id,
        createdAt: new Date().toISOString(),
        type: entry.type,
        branchId: entry.branchId,
        branchName: entry.branchName,
        summary: entry.summary,
        items: entry.items,
      };
      setReservations((prev) => [record, ...prev].slice(0, 20));
      if (!authUser) {
        safeWriteJson(GUEST_RESERVATIONS_KEY, [record, ...readGuestReservations()].slice(0, 20));
      }
      return saved;
    },
    [authUser],
  );

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  const value = useMemo<ClientStoreContextValue>(
    () => ({
      cartItems,
      cartCount,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      currentUser,
      reservations,
      registerAccount,
      loginAccount,
      logoutAccount,
      updateProfile,
      recordReservation,
    }),
    [
      cartItems,
      cartCount,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      currentUser,
      reservations,
      registerAccount,
      loginAccount,
      logoutAccount,
      updateProfile,
      recordReservation,
    ],
  );

  return <ClientStoreContext.Provider value={value}>{children}</ClientStoreContext.Provider>;
}

export function useClientStore() {
  const ctx = useContext(ClientStoreContext);
  if (!ctx) {
    throw new Error('useClientStore must be used inside ClientStoreProvider');
  }
  return ctx;
}
