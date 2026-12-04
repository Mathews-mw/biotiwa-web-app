import type { IAdminDashboardMoney } from '../types/admin.types';

import { priceFormatter } from '@/utils/price-formatter';

interface AdminMoneyValueProps {
	values: IAdminDashboardMoney[];
}

export function AdminMoneyValue({ values }: AdminMoneyValueProps) {
	if (values.length === 0) {
		return <span>—</span>;
	}

	return (
		<div className="space-y-1">
			{values.map((value) => (
				<div key={value.currency}>{priceFormatter({ value: value.amount / 100, currency: value.currency })}</div>
			))}
		</div>
	);
}
