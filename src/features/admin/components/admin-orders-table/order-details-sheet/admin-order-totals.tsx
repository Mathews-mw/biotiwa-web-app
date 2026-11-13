import type { IOrderDetails } from '@/features/order/types/order.types';

import { priceFormatter } from '@/utils/price-formatter';

import { OrderDetailsSection } from './order-details-section';

export function AdminOrderTotals({ order }: { order: IOrderDetails['order'] }) {
	const rows = [
		{
			label: 'Produtos',
			value: order.items_amount,
		},
		{
			label: 'Order bump',
			value: order.order_bump_amount,
		},
		{
			label: 'Subtotal',
			value: order.subtotal_amount,
		},
		{
			label: 'Desconto',
			value: -order.discount_amount,
		},
		{
			label: 'Impostos',
			value: order.tax_amount,
		},
		{
			label: 'Frete',
			value: order.shipping_amount,
		},
	];

	return (
		<OrderDetailsSection title="Resumo financeiro">
			<div className="space-y-3">
				{rows.map((row) => (
					<div key={row.label} className="flex justify-between gap-4 text-sm">
						<span className="text-muted-foreground">{row.label}</span>

						<span>{priceFormatter({ value: row.value / 100, currency: order.currency })}</span>
					</div>
				))}

				<div className="border-t pt-3">
					<div className="flex items-center justify-between">
						<span className="font-semibold">Total</span>

						<span className="text-lg font-semibold">
							{priceFormatter({ value: order.total_amount / 100, currency: order.currency })}
						</span>
					</div>
				</div>
			</div>
		</OrderDetailsSection>
	);
}
