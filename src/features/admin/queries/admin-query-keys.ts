export const adminQueryKeys = {
	all: ['admin'] as const,
	affiliates: (...args: unknown[]) => [...adminQueryKeys.all, 'affiliates', ...args] as const,
	affiliatesCommissions: (...args: unknown[]) => [...adminQueryKeys.all, 'affiliates', 'commissions', ...args] as const,
	affiliateDetails: (affiliateId: string) => [...adminQueryKeys.all, 'affiliates', 'details', affiliateId] as const,
	commissions: () => [...adminQueryKeys.all, 'commissions'] as const,
	orders: (...args: unknown[]) => [...adminQueryKeys.all, 'orders', ...args] as const,
	dashboard: (days: number) => [...adminQueryKeys.all, 'dashboard', days] as const,
};
