/* eslint-disable @next/next/no-img-element */
import type { IOrderDetails } from '@/features/order/types/order.types';
import type { ICurrencyCode } from '@/features/commerce/types/commerce-entity-types';

import { priceFormatter } from '@/utils/price-formatter';

import { OrderDetailsSection } from './order-details-section';

export function AdminOrderItems({
	items,
	currency,
}: {
	items: IOrderDetails['order']['items'];
	currency: ICurrencyCode;
}) {
	return (
		<OrderDetailsSection title={`Itens (${items.length})`}>
			<div className="divide-y">
				{items.map((item) => (
					<div key={item.id} className="flex gap-4 py-4 first:pt-0 last:pb-0">
						{item.product?.image_url && (
							<div className="bg-muted size-16 shrink-0 overflow-hidden rounded-lg border">
								<img src={item.product.image_url} alt={item.name} className="size-full object-contain p-1" />
							</div>
						)}

						<div className="min-w-0 flex-1">
							<div className="flex justify-between gap-4">
								<div>
									<p className="font-medium">{item.name}</p>

									<p className="text-muted-foreground text-xs">SKU: {item.sku}</p>

									{(item.metadata?.offer_name as string) && (
										<p className="text-muted-foreground mt-1 text-xs">Oferta: {item.metadata?.offer_name as string}</p>
									)}
								</div>

								<p className="font-medium whitespace-nowrap">
									{priceFormatter({ value: item.total_amount / 100, currency })}
								</p>
							</div>

							<p className="text-muted-foreground mt-2 text-sm">
								{item.quantity}
								{' × '}
								{priceFormatter({ value: item.unit_amount / 100, currency })}
							</p>
						</div>
					</div>
				))}
			</div>
		</OrderDetailsSection>
	);
}
