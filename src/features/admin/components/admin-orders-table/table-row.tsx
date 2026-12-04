import Link from 'next/link';

import type { IAdminOrder } from '../../types/admin.types';

import { dateFormatter } from '@/utils/date-formatter';
import { priceFormatter } from '@/utils/price-formatter';

import { Button } from '@/components/ui/button';
import { TableCell, TableRow } from '@/components/ui/table';
import { OrderStatusBadge } from '@/features/order/components/order-status-badge';
import { PaymentStatusBadge } from '@/features/payment/components/payment-status-badge';

interface IProps {
	adminOrder: IAdminOrder;
	onSelectItem: (item: IAdminOrder) => void;
	onOpenDetailsDialog: () => void;
}

export function AdminOrderTableRow({ adminOrder, onSelectItem, onOpenDetailsDialog }: IProps) {
	const createdAtFormatter = dateFormatter({
		date: adminOrder.created_at,
		includeLabel: true,
	});

	const updatedAtFormatter = adminOrder.updated_at
		? dateFormatter({ date: adminOrder.updated_at, includeLabel: true })
		: null;

	function handleOpenDetailsDialog() {
		onSelectItem(adminOrder);
		onOpenDetailsDialog();
	}

	return (
		<TableRow>
			<TableCell></TableCell>

			<TableCell className="font-mono text-xs">{adminOrder.id}</TableCell>

			<TableCell>
				<div>
					<p className="font-medium">{adminOrder.customer?.name ?? 'Sem nome'}</p>

					<p className="text-muted-foreground text-xs">{adminOrder.customer?.email}</p>
				</div>
			</TableCell>

			<TableCell>
				<OrderStatusBadge status={adminOrder.status} />
			</TableCell>

			<TableCell>{adminOrder.payment_status && <PaymentStatusBadge status={adminOrder.payment_status} />}</TableCell>

			<TableCell>{priceFormatter({ value: adminOrder.total_amount / 100, currency: adminOrder.currency })}</TableCell>

			<TableCell>
				<time title={createdAtFormatter.label ?? ''}>{createdAtFormatter.date}</time>
			</TableCell>

			<TableCell>
				<time title={(updatedAtFormatter && updatedAtFormatter.label) ?? ''}>
					{updatedAtFormatter ? updatedAtFormatter.date : ''}
				</time>
			</TableCell>

			<TableCell>
				<Button size="xs" variant="outline" onClick={handleOpenDetailsDialog}>
					Detalhes
				</Button>
			</TableCell>
		</TableRow>
	);
}
