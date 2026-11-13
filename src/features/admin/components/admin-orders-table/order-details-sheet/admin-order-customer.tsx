import type { IOrderDetails } from '@/features/order/types/order.types';

import { dateFormatter } from '@/utils/date-formatter';

import { DetailItem } from './detail-item';
import { OrderDetailsSection } from './order-details-section';

export function AdminOrderCustomer({ customer }: { customer: IOrderDetails['order']['order_customer'] }) {
	if (!customer) {
		return null;
	}

	const birthDateFormatter = customer.birth_date ? dateFormatter({ date: customer.birth_date }) : null;

	return (
		<OrderDetailsSection title="Cliente">
			<div className="grid gap-4 sm:grid-cols-2">
				<DetailItem label="Nome" value={customer.name} />

				<DetailItem label="Telefone" value={customer.phone ?? '—'} />

				<DetailItem label="Email" value={customer.email} />

				<span></span>

				<DetailItem label="CPF" value={customer.document ?? '—'} />

				<DetailItem label="Nascimento" value={birthDateFormatter ? birthDateFormatter.date : '—'} />
			</div>
		</OrderDetailsSection>
	);
}
