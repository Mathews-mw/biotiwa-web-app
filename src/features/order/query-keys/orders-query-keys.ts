export const ordersQueryKeys = {
	all: ['orders'] as const,
	userHistory: (...args: unknown[]) => [...ordersQueryKeys.all, 'user-history', ...args] as const,
	details: (orderId: string) => [...ordersQueryKeys.all, 'details', orderId] as const,
};
