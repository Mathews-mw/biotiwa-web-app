import type { IOrderDetails } from '@/features/order/types/order.types';

import { CopyButton } from '@/components/copy-button';
import { AdminOrderItems } from './admin-order-items';
import { AdminOrderTotals } from './admin-order-totals';
import { ScrollArea } from '@/components/ui/scroll-area';
import { AdminOrderPayment } from './admin-order-payment';
import { AdminOrderOverview } from './admin-order-overview';
import { AdminOrderShipping } from './admin-order-shipping';
import { AdminOrderCustomer } from './admin-order-customer';
import { AdminOrderPromotion } from './admin-order-promotion';
import { OrderStatusBadge } from '@/features/order/components/order-status-badge';
import { SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';

export function AdminOrderDetailsContent({ data }: { data: IOrderDetails }) {
	const { order, payment } = data;

	return (
		<>
			<SheetHeader className="border-b px-6 py-5">
				<div className="flex items-start justify-between gap-4 pr-8">
					<div>
						<SheetTitle>Detalhes do pedido</SheetTitle>

						<div className="flex items-center gap-2">
							<SheetDescription className="font-mono">#{order.id}</SheetDescription>

							<CopyButton iconOnly value={order.id} />
						</div>
					</div>

					<OrderStatusBadge status={order.status} />
				</div>
			</SheetHeader>

			<ScrollArea className="h-[calc(100vh-90px)]">
				<div className="space-y-6 p-6">
					<AdminOrderOverview order={order} />

					<AdminOrderCustomer customer={order.order_customer} />

					<AdminOrderItems items={order.items} currency={order.currency} />

					<AdminOrderTotals order={order} />

					{order.order_promotion && <AdminOrderPromotion promotion={order.order_promotion} currency={order.currency} />}

					<AdminOrderPayment payment={payment} />

					<AdminOrderShipping address={order.order_shipping_address} rate={order.order_shipping_rate} />
				</div>
			</ScrollArea>
		</>
	);
}
