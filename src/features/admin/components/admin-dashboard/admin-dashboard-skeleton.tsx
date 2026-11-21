import { Skeleton } from '@/components/ui/skeleton';

export function AdminDashboardSkeleton() {
	return (
		<div className="space-y-8">
			<div className="space-y-2">
				<Skeleton className="h-8 w-40" />
				<Skeleton className="h-4 w-72" />
			</div>

			<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
				{Array.from({
					length: 4,
				}).map((_, index) => (
					<Skeleton key={index} className="h-32" />
				))}
			</div>

			<div className="grid gap-4 lg:grid-cols-2">
				<Skeleton className="h-40" />
				<Skeleton className="h-40" />
			</div>

			<Skeleton className="h-80" />
		</div>
	);
}
