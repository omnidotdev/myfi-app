// @ts-nocheck
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
import { DocumentTypeDecoration } from '@graphql-typed-document-node/core';
import { useQuery, useSuspenseQuery, useInfiniteQuery, useSuspenseInfiniteQuery, UseQueryOptions, UseSuspenseQueryOptions, UseInfiniteQueryOptions, InfiniteData, UseSuspenseInfiniteQueryOptions } from '@tanstack/react-query';
import { graphqlFetch } from '@/lib/graphql/graphqlFetch';
export enum AccountSubType {
  AccountsPayable = 'accounts_payable',
  AccountsReceivable = 'accounts_receivable',
  Bank = 'bank',
  Cash = 'cash',
  CostOfGoods = 'cost_of_goods',
  CreditCard = 'credit_card',
  CryptoGains = 'crypto_gains',
  CryptoLosses = 'crypto_losses',
  CryptoWallet = 'crypto_wallet',
  CustomerCredit = 'customer_credit',
  FixedAsset = 'fixed_asset',
  FxGainLoss = 'fx_gain_loss',
  InterestIncome = 'interest_income',
  Inventory = 'inventory',
  Investment = 'investment',
  Loan = 'loan',
  Mortgage = 'mortgage',
  OperatingExpense = 'operating_expense',
  OtherAsset = 'other_asset',
  OtherEquity = 'other_equity',
  OtherExpense = 'other_expense',
  OtherLiability = 'other_liability',
  OtherRevenue = 'other_revenue',
  OwnersEquity = 'owners_equity',
  Payroll = 'payroll',
  RetainedEarnings = 'retained_earnings',
  Sales = 'sales',
  ServiceRevenue = 'service_revenue',
  TaxExpense = 'tax_expense',
  UndepositedFunds = 'undeposited_funds'
}

export enum AccountType {
  Asset = 'asset',
  Equity = 'equity',
  Expense = 'expense',
  Liability = 'liability',
  Revenue = 'revenue'
}

export enum BudgetPeriod {
  Monthly = 'monthly',
  Quarterly = 'quarterly',
  Yearly = 'yearly'
}

export type AccountMappingsQueryVariables = Exact<{
  bookId: string;
}>;


export type AccountMappingsQuery = { accountMappings: { nodes: Array<{ rowId: string, bookId: string, eventType: string, debitAccountId: string, creditAccountId: string, debitAccount: { rowId: string, name: string, code: string | null } | null, creditAccount: { rowId: string, name: string, code: string | null } | null } | null> } | null };

export type AllAccountsQueryVariables = Exact<{
  bookId: string;
}>;


export type AllAccountsQuery = { accounts: { nodes: Array<{ rowId: string, bookId: string, parentId: string | null, name: string, code: string | null, type: AccountType, subType: AccountSubType | null, isPlaceholder: boolean, isActive: boolean, createdAt: string | null, updatedAt: string | null, parent: { rowId: string, name: string, code: string | null } | null, children: { nodes: Array<{ rowId: string, name: string, code: string | null, type: AccountType } | null> } } | null> } | null };

export type AllBooksQueryVariables = Exact<{
  organizationId: string;
}>;


export type AllBooksQuery = { books: { nodes: Array<{ rowId: string, organizationId: string, name: string, type: string, currency: string, fiscalYearStartMonth: number, createdAt: string | null, updatedAt: string | null } | null> } | null };

export type AllBudgetsQueryVariables = Exact<{
  bookId: string;
}>;


export type AllBudgetsQuery = { budgets: { nodes: Array<{ rowId: string, bookId: string, accountId: string, amount: string, period: BudgetPeriod, rollover: boolean, createdAt: string | null, updatedAt: string | null, account: { rowId: string, name: string, code: string | null } | null } | null> } | null };

export type AllJournalEntriesQueryVariables = Exact<{
  bookId: string;
  first?: number | null | undefined;
  after?: string | null | undefined;
}>;


export type AllJournalEntriesQuery = { journalEntries: { totalCount: number, nodes: Array<{ rowId: string, bookId: string, date: string, memo: string | null, source: string, sourceReferenceId: string | null, isReviewed: boolean, isReconciled: boolean, createdAt: string | null, updatedAt: string | null, journalLines: { nodes: Array<{ rowId: string, accountId: string, debit: string, credit: string, memo: string | null, account: { rowId: string, name: string, code: string | null, type: AccountType } | null } | null> } } | null>, pageInfo: { hasNextPage: boolean, endCursor: string | null } } | null };

export type PendingReconciliationQueryVariables = Exact<{
  bookId: string;
  status?: string | null | undefined;
}>;


export type PendingReconciliationQuery = { reconciliationQueues: { totalCount: number, nodes: Array<{ rowId: string, bookId: string, journalEntryId: string, suggestedDebitAccountId: string | null, suggestedCreditAccountId: string | null, status: string, reviewedAt: string | null, reviewedBy: string | null, createdAt: string | null, source: string | null, journalEntry: { rowId: string, date: string, memo: string | null, source: string, isReviewed: boolean } | null } | null> } | null };

export type AllSavingsGoalsQueryVariables = Exact<{
  bookId: string;
}>;


export type AllSavingsGoalsQuery = { savingsGoals: { nodes: Array<{ rowId: string, bookId: string, accountId: string, name: string, targetAmount: string, targetDate: string | null, createdAt: string | null, updatedAt: string | null, account: { rowId: string, name: string, code: string | null } | null } | null> } | null };


export class TypedDocumentString<TResult, TVariables>
  extends String
  implements DocumentTypeDecoration<TResult, TVariables>
{
  __apiType?: NonNullable<DocumentTypeDecoration<TResult, TVariables>['__apiType']>;
  private value: string;
  public __meta__?: Record<string, any> | undefined;

  constructor(value: string, __meta__?: Record<string, any> | undefined) {
    super(value);
    this.value = value;
    this.__meta__ = __meta__;
  }

  override toString(): string & DocumentTypeDecoration<TResult, TVariables> {
    return this.value;
  }
}

export const AccountMappingsDocument = new TypedDocumentString(`
    query AccountMappings($bookId: UUID!) {
  accountMappings(condition: {bookId: $bookId}) {
    nodes {
      rowId
      bookId
      eventType
      debitAccountId
      creditAccountId
      debitAccount {
        rowId
        name
        code
      }
      creditAccount {
        rowId
        name
        code
      }
    }
  }
}
    `);

export const useAccountMappingsQuery = <
      TData = AccountMappingsQuery,
      TError = unknown
    >(
      variables: AccountMappingsQueryVariables,
      options?: Omit<UseQueryOptions<AccountMappingsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<AccountMappingsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<AccountMappingsQuery, TError, TData>(
      {
    queryKey: ['AccountMappings', variables],
    queryFn: graphqlFetch<AccountMappingsQuery, AccountMappingsQueryVariables>(AccountMappingsDocument, variables),
    ...options
  }
    )};

useAccountMappingsQuery.getKey = (variables: AccountMappingsQueryVariables) => ['AccountMappings', variables];

export const useSuspenseAccountMappingsQuery = <
      TData = AccountMappingsQuery,
      TError = unknown
    >(
      variables: AccountMappingsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<AccountMappingsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<AccountMappingsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<AccountMappingsQuery, TError, TData>(
      {
    queryKey: ['AccountMappings', variables],
    queryFn: graphqlFetch<AccountMappingsQuery, AccountMappingsQueryVariables>(AccountMappingsDocument, variables),
    ...options
  }
    )};

useSuspenseAccountMappingsQuery.getKey = (variables: AccountMappingsQueryVariables) => ['AccountMappings', variables];

export const useInfiniteAccountMappingsQuery = <
      TData = InfiniteData<AccountMappingsQuery>,
      TError = unknown
    >(
      variables: AccountMappingsQueryVariables,
      options: Omit<UseInfiniteQueryOptions<AccountMappingsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<AccountMappingsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<AccountMappingsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['AccountMappings.infinite', variables],
      queryFn: (metaData) => graphqlFetch<AccountMappingsQuery, AccountMappingsQueryVariables>(AccountMappingsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteAccountMappingsQuery.getKey = (variables: AccountMappingsQueryVariables) => ['AccountMappings.infinite', variables];

export const useSuspenseInfiniteAccountMappingsQuery = <
      TData = InfiniteData<AccountMappingsQuery>,
      TError = unknown
    >(
      variables: AccountMappingsQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<AccountMappingsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<AccountMappingsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<AccountMappingsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['AccountMappings.infinite', variables],
      queryFn: (metaData) => graphqlFetch<AccountMappingsQuery, AccountMappingsQueryVariables>(AccountMappingsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteAccountMappingsQuery.getKey = (variables: AccountMappingsQueryVariables) => ['AccountMappings.infinite', variables];


useAccountMappingsQuery.fetcher = (variables: AccountMappingsQueryVariables, options?: RequestInit['headers']) => graphqlFetch<AccountMappingsQuery, AccountMappingsQueryVariables>(AccountMappingsDocument, variables, options);

export const AllAccountsDocument = new TypedDocumentString(`
    query AllAccounts($bookId: UUID!) {
  accounts(condition: {bookId: $bookId}) {
    nodes {
      rowId
      bookId
      parentId
      name
      code
      type
      subType
      isPlaceholder
      isActive
      createdAt
      updatedAt
      parent {
        rowId
        name
        code
      }
      children: childAccounts {
        nodes {
          rowId
          name
          code
          type
        }
      }
    }
  }
}
    `);

export const useAllAccountsQuery = <
      TData = AllAccountsQuery,
      TError = unknown
    >(
      variables: AllAccountsQueryVariables,
      options?: Omit<UseQueryOptions<AllAccountsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<AllAccountsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<AllAccountsQuery, TError, TData>(
      {
    queryKey: ['AllAccounts', variables],
    queryFn: graphqlFetch<AllAccountsQuery, AllAccountsQueryVariables>(AllAccountsDocument, variables),
    ...options
  }
    )};

useAllAccountsQuery.getKey = (variables: AllAccountsQueryVariables) => ['AllAccounts', variables];

export const useSuspenseAllAccountsQuery = <
      TData = AllAccountsQuery,
      TError = unknown
    >(
      variables: AllAccountsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<AllAccountsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<AllAccountsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<AllAccountsQuery, TError, TData>(
      {
    queryKey: ['AllAccounts', variables],
    queryFn: graphqlFetch<AllAccountsQuery, AllAccountsQueryVariables>(AllAccountsDocument, variables),
    ...options
  }
    )};

useSuspenseAllAccountsQuery.getKey = (variables: AllAccountsQueryVariables) => ['AllAccounts', variables];

export const useInfiniteAllAccountsQuery = <
      TData = InfiniteData<AllAccountsQuery>,
      TError = unknown
    >(
      variables: AllAccountsQueryVariables,
      options: Omit<UseInfiniteQueryOptions<AllAccountsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<AllAccountsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<AllAccountsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['AllAccounts.infinite', variables],
      queryFn: (metaData) => graphqlFetch<AllAccountsQuery, AllAccountsQueryVariables>(AllAccountsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteAllAccountsQuery.getKey = (variables: AllAccountsQueryVariables) => ['AllAccounts.infinite', variables];

export const useSuspenseInfiniteAllAccountsQuery = <
      TData = InfiniteData<AllAccountsQuery>,
      TError = unknown
    >(
      variables: AllAccountsQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<AllAccountsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<AllAccountsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<AllAccountsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['AllAccounts.infinite', variables],
      queryFn: (metaData) => graphqlFetch<AllAccountsQuery, AllAccountsQueryVariables>(AllAccountsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteAllAccountsQuery.getKey = (variables: AllAccountsQueryVariables) => ['AllAccounts.infinite', variables];


useAllAccountsQuery.fetcher = (variables: AllAccountsQueryVariables, options?: RequestInit['headers']) => graphqlFetch<AllAccountsQuery, AllAccountsQueryVariables>(AllAccountsDocument, variables, options);

export const AllBooksDocument = new TypedDocumentString(`
    query AllBooks($organizationId: String!) {
  books(condition: {organizationId: $organizationId}) {
    nodes {
      rowId
      organizationId
      name
      type
      currency
      fiscalYearStartMonth
      createdAt
      updatedAt
    }
  }
}
    `);

export const useAllBooksQuery = <
      TData = AllBooksQuery,
      TError = unknown
    >(
      variables: AllBooksQueryVariables,
      options?: Omit<UseQueryOptions<AllBooksQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<AllBooksQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<AllBooksQuery, TError, TData>(
      {
    queryKey: ['AllBooks', variables],
    queryFn: graphqlFetch<AllBooksQuery, AllBooksQueryVariables>(AllBooksDocument, variables),
    ...options
  }
    )};

useAllBooksQuery.getKey = (variables: AllBooksQueryVariables) => ['AllBooks', variables];

export const useSuspenseAllBooksQuery = <
      TData = AllBooksQuery,
      TError = unknown
    >(
      variables: AllBooksQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<AllBooksQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<AllBooksQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<AllBooksQuery, TError, TData>(
      {
    queryKey: ['AllBooks', variables],
    queryFn: graphqlFetch<AllBooksQuery, AllBooksQueryVariables>(AllBooksDocument, variables),
    ...options
  }
    )};

useSuspenseAllBooksQuery.getKey = (variables: AllBooksQueryVariables) => ['AllBooks', variables];

export const useInfiniteAllBooksQuery = <
      TData = InfiniteData<AllBooksQuery>,
      TError = unknown
    >(
      variables: AllBooksQueryVariables,
      options: Omit<UseInfiniteQueryOptions<AllBooksQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<AllBooksQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<AllBooksQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['AllBooks.infinite', variables],
      queryFn: (metaData) => graphqlFetch<AllBooksQuery, AllBooksQueryVariables>(AllBooksDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteAllBooksQuery.getKey = (variables: AllBooksQueryVariables) => ['AllBooks.infinite', variables];

export const useSuspenseInfiniteAllBooksQuery = <
      TData = InfiniteData<AllBooksQuery>,
      TError = unknown
    >(
      variables: AllBooksQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<AllBooksQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<AllBooksQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<AllBooksQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['AllBooks.infinite', variables],
      queryFn: (metaData) => graphqlFetch<AllBooksQuery, AllBooksQueryVariables>(AllBooksDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteAllBooksQuery.getKey = (variables: AllBooksQueryVariables) => ['AllBooks.infinite', variables];


useAllBooksQuery.fetcher = (variables: AllBooksQueryVariables, options?: RequestInit['headers']) => graphqlFetch<AllBooksQuery, AllBooksQueryVariables>(AllBooksDocument, variables, options);

export const AllBudgetsDocument = new TypedDocumentString(`
    query AllBudgets($bookId: UUID!) {
  budgets(condition: {bookId: $bookId}) {
    nodes {
      rowId
      bookId
      accountId
      amount
      period
      rollover
      createdAt
      updatedAt
      account {
        rowId
        name
        code
      }
    }
  }
}
    `);

export const useAllBudgetsQuery = <
      TData = AllBudgetsQuery,
      TError = unknown
    >(
      variables: AllBudgetsQueryVariables,
      options?: Omit<UseQueryOptions<AllBudgetsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<AllBudgetsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<AllBudgetsQuery, TError, TData>(
      {
    queryKey: ['AllBudgets', variables],
    queryFn: graphqlFetch<AllBudgetsQuery, AllBudgetsQueryVariables>(AllBudgetsDocument, variables),
    ...options
  }
    )};

useAllBudgetsQuery.getKey = (variables: AllBudgetsQueryVariables) => ['AllBudgets', variables];

export const useSuspenseAllBudgetsQuery = <
      TData = AllBudgetsQuery,
      TError = unknown
    >(
      variables: AllBudgetsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<AllBudgetsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<AllBudgetsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<AllBudgetsQuery, TError, TData>(
      {
    queryKey: ['AllBudgets', variables],
    queryFn: graphqlFetch<AllBudgetsQuery, AllBudgetsQueryVariables>(AllBudgetsDocument, variables),
    ...options
  }
    )};

useSuspenseAllBudgetsQuery.getKey = (variables: AllBudgetsQueryVariables) => ['AllBudgets', variables];

export const useInfiniteAllBudgetsQuery = <
      TData = InfiniteData<AllBudgetsQuery>,
      TError = unknown
    >(
      variables: AllBudgetsQueryVariables,
      options: Omit<UseInfiniteQueryOptions<AllBudgetsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<AllBudgetsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<AllBudgetsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['AllBudgets.infinite', variables],
      queryFn: (metaData) => graphqlFetch<AllBudgetsQuery, AllBudgetsQueryVariables>(AllBudgetsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteAllBudgetsQuery.getKey = (variables: AllBudgetsQueryVariables) => ['AllBudgets.infinite', variables];

export const useSuspenseInfiniteAllBudgetsQuery = <
      TData = InfiniteData<AllBudgetsQuery>,
      TError = unknown
    >(
      variables: AllBudgetsQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<AllBudgetsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<AllBudgetsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<AllBudgetsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['AllBudgets.infinite', variables],
      queryFn: (metaData) => graphqlFetch<AllBudgetsQuery, AllBudgetsQueryVariables>(AllBudgetsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteAllBudgetsQuery.getKey = (variables: AllBudgetsQueryVariables) => ['AllBudgets.infinite', variables];


useAllBudgetsQuery.fetcher = (variables: AllBudgetsQueryVariables, options?: RequestInit['headers']) => graphqlFetch<AllBudgetsQuery, AllBudgetsQueryVariables>(AllBudgetsDocument, variables, options);

export const AllJournalEntriesDocument = new TypedDocumentString(`
    query AllJournalEntries($bookId: UUID!, $first: Int, $after: Cursor) {
  journalEntries(
    condition: {bookId: $bookId}
    orderBy: DATE_DESC
    first: $first
    after: $after
  ) {
    nodes {
      rowId
      bookId
      date
      memo
      source
      sourceReferenceId
      isReviewed
      isReconciled
      createdAt
      updatedAt
      journalLines {
        nodes {
          rowId
          accountId
          debit
          credit
          memo
          account {
            rowId
            name
            code
            type
          }
        }
      }
    }
    pageInfo {
      hasNextPage
      endCursor
    }
    totalCount
  }
}
    `);

export const useAllJournalEntriesQuery = <
      TData = AllJournalEntriesQuery,
      TError = unknown
    >(
      variables: AllJournalEntriesQueryVariables,
      options?: Omit<UseQueryOptions<AllJournalEntriesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<AllJournalEntriesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<AllJournalEntriesQuery, TError, TData>(
      {
    queryKey: ['AllJournalEntries', variables],
    queryFn: graphqlFetch<AllJournalEntriesQuery, AllJournalEntriesQueryVariables>(AllJournalEntriesDocument, variables),
    ...options
  }
    )};

useAllJournalEntriesQuery.getKey = (variables: AllJournalEntriesQueryVariables) => ['AllJournalEntries', variables];

export const useSuspenseAllJournalEntriesQuery = <
      TData = AllJournalEntriesQuery,
      TError = unknown
    >(
      variables: AllJournalEntriesQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<AllJournalEntriesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<AllJournalEntriesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<AllJournalEntriesQuery, TError, TData>(
      {
    queryKey: ['AllJournalEntries', variables],
    queryFn: graphqlFetch<AllJournalEntriesQuery, AllJournalEntriesQueryVariables>(AllJournalEntriesDocument, variables),
    ...options
  }
    )};

useSuspenseAllJournalEntriesQuery.getKey = (variables: AllJournalEntriesQueryVariables) => ['AllJournalEntries', variables];

export const useInfiniteAllJournalEntriesQuery = <
      TData = InfiniteData<AllJournalEntriesQuery>,
      TError = unknown
    >(
      variables: AllJournalEntriesQueryVariables,
      options: Omit<UseInfiniteQueryOptions<AllJournalEntriesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<AllJournalEntriesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<AllJournalEntriesQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['AllJournalEntries.infinite', variables],
      queryFn: (metaData) => graphqlFetch<AllJournalEntriesQuery, AllJournalEntriesQueryVariables>(AllJournalEntriesDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteAllJournalEntriesQuery.getKey = (variables: AllJournalEntriesQueryVariables) => ['AllJournalEntries.infinite', variables];

export const useSuspenseInfiniteAllJournalEntriesQuery = <
      TData = InfiniteData<AllJournalEntriesQuery>,
      TError = unknown
    >(
      variables: AllJournalEntriesQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<AllJournalEntriesQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<AllJournalEntriesQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<AllJournalEntriesQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['AllJournalEntries.infinite', variables],
      queryFn: (metaData) => graphqlFetch<AllJournalEntriesQuery, AllJournalEntriesQueryVariables>(AllJournalEntriesDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteAllJournalEntriesQuery.getKey = (variables: AllJournalEntriesQueryVariables) => ['AllJournalEntries.infinite', variables];


useAllJournalEntriesQuery.fetcher = (variables: AllJournalEntriesQueryVariables, options?: RequestInit['headers']) => graphqlFetch<AllJournalEntriesQuery, AllJournalEntriesQueryVariables>(AllJournalEntriesDocument, variables, options);

export const PendingReconciliationDocument = new TypedDocumentString(`
    query PendingReconciliation($bookId: UUID!, $status: String) {
  reconciliationQueues(condition: {bookId: $bookId, status: $status}) {
    nodes {
      rowId
      bookId
      journalEntryId
      source: categorizationSource
      suggestedDebitAccountId
      suggestedCreditAccountId
      status
      reviewedAt
      reviewedBy
      createdAt
      journalEntry {
        rowId
        date
        memo
        source
        isReviewed
      }
    }
    totalCount
  }
}
    `);

export const usePendingReconciliationQuery = <
      TData = PendingReconciliationQuery,
      TError = unknown
    >(
      variables: PendingReconciliationQueryVariables,
      options?: Omit<UseQueryOptions<PendingReconciliationQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<PendingReconciliationQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<PendingReconciliationQuery, TError, TData>(
      {
    queryKey: ['PendingReconciliation', variables],
    queryFn: graphqlFetch<PendingReconciliationQuery, PendingReconciliationQueryVariables>(PendingReconciliationDocument, variables),
    ...options
  }
    )};

usePendingReconciliationQuery.getKey = (variables: PendingReconciliationQueryVariables) => ['PendingReconciliation', variables];

export const useSuspensePendingReconciliationQuery = <
      TData = PendingReconciliationQuery,
      TError = unknown
    >(
      variables: PendingReconciliationQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<PendingReconciliationQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<PendingReconciliationQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<PendingReconciliationQuery, TError, TData>(
      {
    queryKey: ['PendingReconciliation', variables],
    queryFn: graphqlFetch<PendingReconciliationQuery, PendingReconciliationQueryVariables>(PendingReconciliationDocument, variables),
    ...options
  }
    )};

useSuspensePendingReconciliationQuery.getKey = (variables: PendingReconciliationQueryVariables) => ['PendingReconciliation', variables];

export const useInfinitePendingReconciliationQuery = <
      TData = InfiniteData<PendingReconciliationQuery>,
      TError = unknown
    >(
      variables: PendingReconciliationQueryVariables,
      options: Omit<UseInfiniteQueryOptions<PendingReconciliationQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<PendingReconciliationQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<PendingReconciliationQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PendingReconciliation.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PendingReconciliationQuery, PendingReconciliationQueryVariables>(PendingReconciliationDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfinitePendingReconciliationQuery.getKey = (variables: PendingReconciliationQueryVariables) => ['PendingReconciliation.infinite', variables];

export const useSuspenseInfinitePendingReconciliationQuery = <
      TData = InfiniteData<PendingReconciliationQuery>,
      TError = unknown
    >(
      variables: PendingReconciliationQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<PendingReconciliationQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<PendingReconciliationQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<PendingReconciliationQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['PendingReconciliation.infinite', variables],
      queryFn: (metaData) => graphqlFetch<PendingReconciliationQuery, PendingReconciliationQueryVariables>(PendingReconciliationDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfinitePendingReconciliationQuery.getKey = (variables: PendingReconciliationQueryVariables) => ['PendingReconciliation.infinite', variables];


usePendingReconciliationQuery.fetcher = (variables: PendingReconciliationQueryVariables, options?: RequestInit['headers']) => graphqlFetch<PendingReconciliationQuery, PendingReconciliationQueryVariables>(PendingReconciliationDocument, variables, options);

export const AllSavingsGoalsDocument = new TypedDocumentString(`
    query AllSavingsGoals($bookId: UUID!) {
  savingsGoals(condition: {bookId: $bookId}) {
    nodes {
      rowId
      bookId
      accountId
      name
      targetAmount
      targetDate
      createdAt
      updatedAt
      account {
        rowId
        name
        code
      }
    }
  }
}
    `);

export const useAllSavingsGoalsQuery = <
      TData = AllSavingsGoalsQuery,
      TError = unknown
    >(
      variables: AllSavingsGoalsQueryVariables,
      options?: Omit<UseQueryOptions<AllSavingsGoalsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseQueryOptions<AllSavingsGoalsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useQuery<AllSavingsGoalsQuery, TError, TData>(
      {
    queryKey: ['AllSavingsGoals', variables],
    queryFn: graphqlFetch<AllSavingsGoalsQuery, AllSavingsGoalsQueryVariables>(AllSavingsGoalsDocument, variables),
    ...options
  }
    )};

useAllSavingsGoalsQuery.getKey = (variables: AllSavingsGoalsQueryVariables) => ['AllSavingsGoals', variables];

export const useSuspenseAllSavingsGoalsQuery = <
      TData = AllSavingsGoalsQuery,
      TError = unknown
    >(
      variables: AllSavingsGoalsQueryVariables,
      options?: Omit<UseSuspenseQueryOptions<AllSavingsGoalsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseQueryOptions<AllSavingsGoalsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseQuery<AllSavingsGoalsQuery, TError, TData>(
      {
    queryKey: ['AllSavingsGoals', variables],
    queryFn: graphqlFetch<AllSavingsGoalsQuery, AllSavingsGoalsQueryVariables>(AllSavingsGoalsDocument, variables),
    ...options
  }
    )};

useSuspenseAllSavingsGoalsQuery.getKey = (variables: AllSavingsGoalsQueryVariables) => ['AllSavingsGoals', variables];

export const useInfiniteAllSavingsGoalsQuery = <
      TData = InfiniteData<AllSavingsGoalsQuery>,
      TError = unknown
    >(
      variables: AllSavingsGoalsQueryVariables,
      options: Omit<UseInfiniteQueryOptions<AllSavingsGoalsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseInfiniteQueryOptions<AllSavingsGoalsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useInfiniteQuery<AllSavingsGoalsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['AllSavingsGoals.infinite', variables],
      queryFn: (metaData) => graphqlFetch<AllSavingsGoalsQuery, AllSavingsGoalsQueryVariables>(AllSavingsGoalsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useInfiniteAllSavingsGoalsQuery.getKey = (variables: AllSavingsGoalsQueryVariables) => ['AllSavingsGoals.infinite', variables];

export const useSuspenseInfiniteAllSavingsGoalsQuery = <
      TData = InfiniteData<AllSavingsGoalsQuery>,
      TError = unknown
    >(
      variables: AllSavingsGoalsQueryVariables,
      options: Omit<UseSuspenseInfiniteQueryOptions<AllSavingsGoalsQuery, TError, TData>, 'queryKey'> & { queryKey?: UseSuspenseInfiniteQueryOptions<AllSavingsGoalsQuery, TError, TData>['queryKey'] }
    ) => {
    
    return useSuspenseInfiniteQuery<AllSavingsGoalsQuery, TError, TData>(
      (() => {
    const { queryKey: optionsQueryKey, ...restOptions } = options;
    return {
      queryKey: optionsQueryKey ?? ['AllSavingsGoals.infinite', variables],
      queryFn: (metaData) => graphqlFetch<AllSavingsGoalsQuery, AllSavingsGoalsQueryVariables>(AllSavingsGoalsDocument, {...variables, ...(metaData.pageParam ?? {})})(),
      ...restOptions
    }
  })()
    )};

useSuspenseInfiniteAllSavingsGoalsQuery.getKey = (variables: AllSavingsGoalsQueryVariables) => ['AllSavingsGoals.infinite', variables];


useAllSavingsGoalsQuery.fetcher = (variables: AllSavingsGoalsQueryVariables, options?: RequestInit['headers']) => graphqlFetch<AllSavingsGoalsQuery, AllSavingsGoalsQueryVariables>(AllSavingsGoalsDocument, variables, options);
