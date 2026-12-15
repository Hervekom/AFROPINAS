import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { BEAUTY_PRODUCTS, type ProductItem } from '../data/brand';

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
  items?: Array<{ productId: string; name: string; quantity: number }>;
}

export interface ClientProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  preferredBranchId: 'pasig' | 'taguig';
  createdAt: string;
}

interface StoredAccountRecord extends ClientProfile {
  passwordHash: string;
}

interface RegisterInput {
  fullName: string;
  email: string;
  phone: string;
  preferredBranchId: 'pasig' | 'taguig';
  password: string;
}

interface LoginInput {
  email: string;
  password: string;
}

interface UpdateProfileInput {
  fullName: string;
  phone: string;
  preferredBranchId: 'pasig' | 'taguig';
}

interface ClientStoreContextValue {
  cartItems: CartItem[];
  cartCount: number;
  addToCart: (product: ProductItem, quantity?: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  currentUser: ClientProfile | null;
  reservations: ClientReservationRecord[];
  registerAccount: (input: RegisterInput) => Promise<{ ok: true } | { ok: false; error: string }>;
  loginAccount: (input: LoginInput) => Promise<{ ok: true } | { ok: false; error: string }>;
  logoutAccount: () => void;
  updateProfile: (input: UpdateProfileInput) => { ok: true } | { ok: false; error: string };
  recordReservation: (
    entry: Omit<ClientReservationRecord, 'id' | 'createdAt'>,
  ) => void;
}

const ACCOUNTS_KEY = 'afropinas_accounts_v1';
const SESSION_KEY = 'afropinas_session_email_v1';
const GUEST_CART_KEY = 'afropinas_cart_guest_v1';
const GUEST_RESERVATIONS_KEY = 'afropinas_reservations_guest_v1';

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

async function hashPassword(password: string): Promise<string> {
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const encoded = new TextEncoder().encode(`afropinas::${password}`);
    const digest = await window.crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(digest))
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('');
  }
  return `fallback_${btoa(unescape(encodeURIComponent(password)))}`;
}

function getCartStorageKey(email: string | null): string {
  return email ? `afropinas_cart_${email.toLowerCase()}` : GUEST_CART_KEY;
}

function getReservationsStorageKey(email: string | null): string {
  return email ? `afropinas_reservations_${email.toLowerCase()}` : GUEST_RESERVATIONS_KEY;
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

function toPublicProfile(account: StoredAccountRecord): ClientProfile {
  return {
    id: account.id,
    fullName: account.fullName,
    email: account.email,
    phone: account.phone,
    preferredBranchId: account.preferredBranchId,
    createdAt: account.createdAt,
  };
}

export function ClientStoreProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<ClientProfile | null>(() => {
    const sessionEmail = safeReadJson<string | null>(SESSION_KEY, null);
    if (!sessionEmail) return null;
    const accounts = safeReadJson<StoredAccountRecord[]>(ACCOUNTS_KEY, []);
    const matched = accounts.find(
      (acc) => acc.email.toLowerCase() === sessionEmail.toLowerCase(),
    );
    return matched ? toPublicProfile(matched) : null;
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const sessionEmail = safeReadJson<string | null>(SESSION_KEY, null);
    return sanitizeCartItems(safeReadJson(getCartStorageKey(sessionEmail), []));
  });

  const [reservations, setReservations] = useState<ClientReservationRecord[]>(() => {
    const sessionEmail = safeReadJson<string | null>(SESSION_KEY, null);
    return safeReadJson<ClientReservationRecord[]>(
      getReservationsStorageKey(sessionEmail),
      [],
    );
  });

  useEffect(() => {
    safeWriteJson(getCartStorageKey(currentUser?.email ?? null), cartItems);
  }, [cartItems, currentUser?.email]);

  useEffect(() => {
    safeWriteJson(getReservationsStorageKey(currentUser?.email ?? null), reservations);
  }, [reservations, currentUser?.email]);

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
  }, []);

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
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const registerAccount = useCallback(
    async (input: RegisterInput): Promise<{ ok: true } | { ok: false; error: string }> => {
      const cleanName = input.fullName.trim();
      const cleanEmail = input.email.trim().toLowerCase();
      const cleanPhone = input.phone.trim();
      const digitsOnly = cleanPhone.replace(/\D/g, '');
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (cleanName.length < 2) {
        return { ok: false, error: 'Please enter your full name (at least 2 characters).' };
      }
      if (!emailPattern.test(cleanEmail)) {
        return { ok: false, error: 'Please enter a valid email address.' };
      }
      if (digitsOnly.length < 10 || digitsOnly.length > 15) {
        return {
          ok: false,
          error: 'Please enter a valid 10–15 digit phone or WhatsApp number.',
        };
      }
      if (input.password.length < 6) {
        return { ok: false, error: 'Password must be at least 6 characters.' };
      }

      const accounts = safeReadJson<StoredAccountRecord[]>(ACCOUNTS_KEY, []);
      if (accounts.some((acc) => acc.email.toLowerCase() === cleanEmail)) {
        return {
          ok: false,
          error: 'An account with this email already exists. Please sign in instead.',
        };
      }

      const passwordHash = await hashPassword(input.password);
      const newRecord: StoredAccountRecord = {
        id: `client_${Date.now()}`,
        fullName: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        preferredBranchId: input.preferredBranchId,
        createdAt: new Date().toISOString(),
        passwordHash,
      };

      safeWriteJson(ACCOUNTS_KEY, [...accounts, newRecord]);
      safeWriteJson(SESSION_KEY, cleanEmail);

      // Carry over current guest cart items into the newly created client account
      const guestCart = sanitizeCartItems(safeReadJson(GUEST_CART_KEY, []));
      if (guestCart.length > 0) {
        safeWriteJson(getCartStorageKey(cleanEmail), guestCart);
        safeWriteJson(GUEST_CART_KEY, []);
      }

      setCurrentUser(toPublicProfile(newRecord));
      setCartItems(guestCart);
      setReservations([]);
      return { ok: true };
    },
    [],
  );

  const loginAccount = useCallback(
    async (input: LoginInput): Promise<{ ok: true } | { ok: false; error: string }> => {
      const cleanEmail = input.email.trim().toLowerCase();
      if (!cleanEmail || !input.password) {
        return { ok: false, error: 'Please enter both your email and password.' };
      }

      const accounts = safeReadJson<StoredAccountRecord[]>(ACCOUNTS_KEY, []);
      const found = accounts.find((acc) => acc.email.toLowerCase() === cleanEmail);
      if (!found) {
        return { ok: false, error: 'Invalid email or password.' };
      }

      const candidateHash = await hashPassword(input.password);
      if (found.passwordHash !== candidateHash) {
        return { ok: false, error: 'Invalid email or password.' };
      }

      safeWriteJson(SESSION_KEY, cleanEmail);

      // Merge any items added as guest before signing in
      const savedUserCart = sanitizeCartItems(safeReadJson(getCartStorageKey(cleanEmail), []));
      const guestCart = sanitizeCartItems(safeReadJson(GUEST_CART_KEY, []));
      const mergedCart = mergeCartLists(savedUserCart, guestCart);
      if (guestCart.length > 0) {
        safeWriteJson(GUEST_CART_KEY, []);
      }

      const savedReservations = safeReadJson<ClientReservationRecord[]>(
        getReservationsStorageKey(cleanEmail),
        [],
      );

      setCurrentUser(toPublicProfile(found));
      setCartItems(mergedCart);
      setReservations(savedReservations);
      return { ok: true };
    },
    [],
  );

  const logoutAccount = useCallback(() => {
    safeWriteJson(SESSION_KEY, null);
    const guestCart = sanitizeCartItems(safeReadJson(GUEST_CART_KEY, []));
    const guestHistory = safeReadJson<ClientReservationRecord[]>(GUEST_RESERVATIONS_KEY, []);
    setCurrentUser(null);
    setCartItems(guestCart);
    setReservations(guestHistory);
  }, []);

  const updateProfile = useCallback(
    (input: UpdateProfileInput): { ok: true } | { ok: false; error: string } => {
      if (!currentUser) {
        return { ok: false, error: 'You must be signed in to update your profile.' };
      }
      const cleanName = input.fullName.trim();
      const cleanPhone = input.phone.trim();
      const digitsOnly = cleanPhone.replace(/\D/g, '');

      if (cleanName.length < 2) {
        return { ok: false, error: 'Please enter your full name (at least 2 characters).' };
      }
      if (digitsOnly.length < 10 || digitsOnly.length > 15) {
        return {
          ok: false,
          error: 'Please enter a valid 10–15 digit phone or WhatsApp number.',
        };
      }

      const accounts = safeReadJson<StoredAccountRecord[]>(ACCOUNTS_KEY, []);
      const updatedAccounts = accounts.map((acc) =>
        acc.email.toLowerCase() === currentUser.email.toLowerCase()
          ? {
              ...acc,
              fullName: cleanName,
              phone: cleanPhone,
              preferredBranchId: input.preferredBranchId,
            }
          : acc,
      );
      safeWriteJson(ACCOUNTS_KEY, updatedAccounts);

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
    (entry: Omit<ClientReservationRecord, 'id' | 'createdAt'>) => {
      const record: ClientReservationRecord = {
        ...entry,
        id: `res_${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setReservations((prev) => [record, ...prev].slice(0, 20));
    },
    [],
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
