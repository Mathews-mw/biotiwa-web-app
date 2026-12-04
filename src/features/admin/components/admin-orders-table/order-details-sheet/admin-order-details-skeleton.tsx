import { Skeleton } from '@/components/ui/skeleton';

export function AdminOrderDetailsSkeleton() {
	return (
		<div>
			<div className="border-b px-6 py-5">
				<Skeleton className="h-6 w-40" />
				<Skeleton className="mt-2 h-4 w-64" />
			</div>

			<div className="space-y-6 p-6">
				<div className="grid grid-cols-2 gap-3">
					{Array.from({
						length: 4,
					}).map((_, index) => (
						<Skeleton key={index} className="h-16" />
					))}
				</div>

				<Skeleton className="h-36" />
				<Skeleton className="h-44" />
				<Skeleton className="h-52" />
			</div>
		</div>
	);
}
