import type { IAdminOrder } from '../../types/admin.types';

import { Table } from '@/components/ui/table';
import { AdminOrdersTableHeader } from './table-header';
import { AdminAOrdersTableContent } from './table-content';
import { TableContainer } from '@/components/table-container';
import { AdminOrdersTableContentSkeleton } from './table-content-skeleton';

interface IProps {
	isLoading: boolean;
	adminOrders: IAdminOrder[];
	onSelectItem: (item: IAdminOrder) => void;
	onOpenDetailsDialog: () => void;
}

export function AdminOrdersTable({ isLoading, adminOrders, onSelectItem, onOpenDetailsDialog }: IProps) {
	return (
		<TableContainer>
			<Table>
				<AdminOrdersTableHeader />

				{isLoading ? (
					<AdminOrdersTableContentSkeleton />
				) : (
					<AdminAOrdersTableContent
						adminOrders={adminOrders}
						onSelectItem={onSelectItem}
						onOpenDetailsDialog={onOpenDetailsDialog}
					/>
				)}
			</Table>
		</TableContainer>
	);
}
