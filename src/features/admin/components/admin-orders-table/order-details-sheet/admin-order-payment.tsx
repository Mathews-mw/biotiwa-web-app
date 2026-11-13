import type { IOrderDetails } from '@/features/order/types/order.types';

import { priceFormatter } from '@/utils/price-formatter';

import { DetailItem } from './detail-item';
import { OrderDetailsSection } from './order-details-section';
import { PaymentStatusBadge } from '@/features/payment/components/payment-status-badge';

export function AdminOrderPayment({ payment }: { payment: IOrderDetails['payment'] }) {
	if (!payment) {
		return (
			<OrderDetailsSection title="Pagamento">
				<p className="text-muted-foreground text-sm">Nenhum pagamento associado ao pedido.</p>
			</OrderDetailsSection>
		);
	}

	return (
		<OrderDetailsSection title="Pagamento">
			<div className="grid gap-4 sm:grid-cols-2">
				<div>
					<p className="text-muted-foreground text-xs">Status</p>

					<div className="mt-1">
						<PaymentStatusBadge status={payment.status} />
					</div>
				</div>

				<DetailItem
					label="Forma"
					value={payment.payment_type === 'CREDIT' ? 'Cartão de crédito' : payment.payment_type}
				/>

				<DetailItem label="Provider" value={payment.provider} />

				<DetailItem label="Valor" value={priceFormatter({ value: payment.amount / 100, currency: payment.currency })} />

				<DetailItem label="Payment Intent" value={payment.provider_payment_intent ?? '—'} />
			</div>
		</OrderDetailsSection>
	);
}
