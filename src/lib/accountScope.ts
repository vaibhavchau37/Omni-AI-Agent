let activeAccountId: string | null = null;

export const setAccountStorageScope = (accountId: string | null) => {
  activeAccountId = accountId;
};

export const accountStorageKey = (baseKey: string) =>
  activeAccountId ? `${baseKey}:${activeAccountId}` : baseKey;