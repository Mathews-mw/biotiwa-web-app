import type { IAdminOrder } from '../../../types/admin.types';

import { useGetOrderDetails } from '@/features/order/hooks/use-orders-query';

import { Sheet, SheetContent } from '@/components/ui/sheet';
import { AdminOrderDetailsContent } from './admin-order-details-content';
import { AdminOrderDetailsError } from '../../admin-order-details-error';
import { AdminOrderDetailsSkeleton } from './admin-order-details-skeleton';

interface IProps {
	order: IAdminOrder | null;
	isOpen: boolean;
	onOpen: (open: boolean) => void;
	onDismissOrderSelection: () => void;
}

export function AdminOrderDetailsSheet({ order, isOpen, onOpen, onDismissOrderSelection }: IProps) {
	const orderDetailsQuery = useGetOrderDetails({
		orderId: order?.id ?? '',
		enabled: Boolean(order?.id) && isOpen,
	});

	function onHandleOpen(open: boolean) {
		onOpen(open);

		if (!open) {
			onDismissOrderSelection();
		}
	}

	return (
		<Sheet open={isOpen} onOpenChange={onHandleOpen}>
			<SheetContent showCloseButton={false} side="right" className="w-full gap-0 p-0 sm:max-w-xl lg:max-w-2xl">
				{orderDetailsQuery.isPending && <AdminOrderDetailsSkeleton />}

				{orderDetailsQuery.isError && <AdminOrderDetailsError onRetry={() => orderDetailsQuery.refetch()} />}

				{orderDetailsQuery.data && <AdminOrderDetailsContent data={orderDetailsQuery.data} />}
			</SheetContent>
		</Sheet>
	);
}
