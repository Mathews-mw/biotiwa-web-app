import type { IOrderDetails } from '@/features/order/types/order.types';
import type { ICurrencyCode } from '@/features/commerce/types/commerce-entity-types';

import { priceFormatter } from '@/utils/price-formatter';
import { formatBasisPoints } from '@/features/promotion/helpers/format-basis';

import { DetailItem } from './detail-item';
import { OrderDetailsSection } from './order-details-section';

import { BadgePercent } from 'lucide-react';

interface AdminOrderPromotionProps {
	promotion: IOrderDetails['order']['order_promotion'];
	currency: ICurrencyCode;
}

export function AdminOrderPromotion({ promotion, currency }: AdminOrderPromotionProps) {
	if (!promotion) {
		return null;
	}

	const promotionType = promotion.type === 'AFFILIATE' ? 'Afiliado' : 'Cupom';

	const discountValue =
		promotion.discount_type === 'PERCENTAGE'
			? formatBasisPoints(promotion.discount_value)
			: priceFormatter({ value: promotion.discount_value, currency });

	return (
		<OrderDetailsSection title="Promoção">
			<div className="flex items-start gap-4">
				<div className="bg-muted flex size-10 shrink-0 items-center justify-center rounded-lg">
					<BadgePercent className="size-5" />
				</div>

				<div className="grid flex-1 gap-4 sm:grid-cols-2">
					<DetailItem label="Código" value={<span className="font-mono font-medium">{promotion.code}</span>} />

					<DetailItem label="Tipo" value={promotionType} />

					<DetailItem label="Benefício" value={discountValue} />

					<DetailItem
						label="Desconto no pedido"
						value={
							<span className="font-medium">
								-{priceFormatter({ value: promotion.discount_amount / 100, currency })}
							</span>
						}
					/>

					{promotion.type === 'AFFILIATE' && promotion.affiliate_commission_rate !== null && (
						<DetailItem label="Comissão do afiliado" value={formatBasisPoints(promotion.affiliate_commission_rate)} />
					)}
				</div>
			</div>
		</OrderDetailsSection>
	);
}
