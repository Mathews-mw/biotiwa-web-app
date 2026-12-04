import { Skeleton } from '@/components/ui/skeleton';
import { TableBody, TableCell, TableRow } from '@/components/ui/table';

export function AdminAffiliatesTableContentSkeleton() {
	return (
		<TableBody>
			{Array.from({ length: 10 }).map((_, index) => {
				return (
					<TableRow key={index}>
						<TableCell></TableCell>
						<TableCell>
							<Skeleton className="h-3 w-60" />
						</TableCell>
						<TableCell>
							<Skeleton className="h-3 w-42" />
						</TableCell>
						<TableCell>
							<Skeleton className="h-3 w-22" />
						</TableCell>
						<TableCell>
							<Skeleton className="h-3 w-22" />
						</TableCell>
						<TableCell>
							<Skeleton className="h-3 w-32" />
						</TableCell>
						<TableCell>
							<Skeleton className="h-3 w-32" />
						</TableCell>
						<TableCell>
							<Skeleton className="h-5 w-6" />
						</TableCell>
					</TableRow>
				);
			})}
		</TableBody>
	);
}
