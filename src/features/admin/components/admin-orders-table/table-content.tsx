import type { IAdminOrder } from '../../types/admin.types';

import { AdminOrderTableRow } from './table-row';
import { TableBody } from '@/components/ui/table';

interface IProps {
	adminOrders: IAdminOrder[];
	onSelectItem: (item: IAdminOrder) => void;
	onOpenDetailsDialog: () => void;
}

export function AdminAOrdersTableContent({ adminOrders, onSelectItem, onOpenDetailsDialog }: IProps) {
	return (
		<TableBody>
			{adminOrders.map((adminOrder) => {
				return (
					<AdminOrderTableRow
						key={adminOrder.id}
						adminOrder={adminOrder}
						onSelectItem={onSelectItem}
						onOpenDetailsDialog={onOpenDetailsDialog}
					/>
				);
			})}
		</TableBody>
	);
}
