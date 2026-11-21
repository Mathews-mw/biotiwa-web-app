import type { IAdminDashboard } from '../../types/admin.types';

import { AdminMoneyValue } from '../admin-money-value';
import { AdminDashboardMetricCard } from './admin-dashboard-metric-card';

import { BadgeDollarSign, Banknote, ShoppingBag, Users } from 'lucide-react';

interface IProps {
	dashboard: IAdminDashboard;
}

export function AdminDashboardMetrics({ dashboard }: IProps) {
	return (
		<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
			<AdminDashboardMetricCard
				title="Receita confirmada"
				icon={Banknote}
				value={<AdminMoneyValue values={dashboard.revenue.values} />}
				description={`${dashboard.revenue.paid_payments} pagamentos confirmados nos últimos ${dashboard.period.days} dias`}
			/>

			<AdminDashboardMetricCard
				title="Pedidos"
				icon={ShoppingBag}
				value={dashboard.orders.created}
				description={`Criados nos últimos ${dashboard.period.days} dias`}
			/>

			<AdminDashboardMetricCard
				title="Afiliados ativos"
				icon={Users}
				value={dashboard.affiliates.active}
				description={
					dashboard.affiliates.pending > 0
						? `${dashboard.affiliates.pending} aguardando revisão`
						: 'Nenhum cadastro aguardando revisão'
				}
			/>

			<AdminDashboardMetricCard
				title="Comissões disponíveis"
				icon={BadgeDollarSign}
				value={<AdminMoneyValue values={dashboard.commissions.available_amount} />}
				description={`${dashboard.commissions.available} comissões disponíveis`}
			/>
		</div>
	);
}
