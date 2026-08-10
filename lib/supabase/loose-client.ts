/**
 * Loose client typing for tables not yet present in types/database.ts.
 * Avoids `any` while still allowing dynamic .from("table") usage.
 */

export type LooseQueryResult<T = unknown> = {
  data: T;
  error: { message: string; code?: string } | null;
  count?: number | null;
};

export type LooseQueryBuilder = {
  select: (
    columns?: string,
    options?: { count?: "exact" | "planned" | "estimated" }
  ) => LooseQueryBuilder;
  insert: (values: unknown) => LooseQueryBuilder;
  update: (values: unknown) => LooseQueryBuilder;
  upsert: (
    values: unknown,
    options?: { onConflict?: string }
  ) => LooseQueryBuilder;
  delete: () => LooseQueryBuilder;
  eq: (column: string, value: unknown) => LooseQueryBuilder;
  neq: (column: string, value: unknown) => LooseQueryBuilder;
  in: (column: string, values: unknown[]) => LooseQueryBuilder;
  order: (
    column: string,
    options?: { ascending?: boolean; nullsFirst?: boolean }
  ) => LooseQueryBuilder;
  limit: (count: number) => LooseQueryBuilder;
  maybeSingle: () => Promise<LooseQueryResult<Record<string, unknown> | null>>;
  single: () => Promise<LooseQueryResult<Record<string, unknown> | null>>;
} & PromiseLike<LooseQueryResult<Record<string, unknown>[] | null>>;

export type LooseSupabaseClient = {
  from: (table: string) => LooseQueryBuilder;
  auth: {
    getUser: () => Promise<{
      data: {
        user: {
          id: string;
          email?: string | null;
          user_metadata?: Record<string, unknown>;
        } | null;
      };
      error: Error | null;
    }>;
  };
};

export function asLooseClient(client: unknown): LooseSupabaseClient {
  return client as LooseSupabaseClient;
}
