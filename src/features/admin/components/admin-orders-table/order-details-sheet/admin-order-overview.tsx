import type { IOrderDetails } from '@/features/order/types/order.types';

import { dateFormatter } from '@/utils/date-formatter';
import { priceFormatter } from '@/utils/price-formatter';

import { OrderInfoCard } from './order-info-card';

export function AdminOrderOverview({ order }: { order: IOrderDetails['order'] }) {
	const createdAtFormatter = dateFormatter({ date: order.created_at, includeLabel: true });

	return (
		<div className="grid grid-cols-2 gap-3">
			<OrderInfoCard label="Criado em" value={createdAtFormatter.date} />

			<OrderInfoCard label="Mercado" value={order.market_code} />

			<OrderInfoCard label="Moeda" value={order.currency} />

			<OrderInfoCard
				label="Total"
				value={priceFormatter({ value: order.total_amount / 100, currency: order.currency })}
			/>
		</div>
	);
}
