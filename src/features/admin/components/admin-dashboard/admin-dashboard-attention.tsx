import type { IAdminDashboard } from '../../types/admin.types';

import { AdminAttentionCard } from '../admin-attention-card';

import { BadgeDollarSign, UserRoundCheck } from 'lucide-react';

interface IProps {
	dashboard: IAdminDashboard;
}

export function AdminDashboardAttention({ dashboard }: IProps) {
	return (
		<section className="space-y-4">
			<div>
				<h2 className="text-lg font-semibold">Requer atenção</h2>

				<p className="text-muted-foreground text-sm">Pendências que podem exigir uma ação administrativa.</p>
			</div>

			<div className="grid gap-4 lg:grid-cols-2">
				<AdminAttentionCard
					title="Solicitações de afiliados"
					description="Cadastros aguardando revisão"
					count={dashboard.affiliates.pending}
					href="/admin/affiliates?status=PENDING"
					action="Revisar"
					icon={UserRoundCheck}
				/>

				<AdminAttentionCard
					title="Comissões elegíveis"
					description="Comissões que já cumpriram o período de retenção"
					count={dashboard.commissions.eligible}
					href="/admin/commissions?eligible_only=true"
					action="Ver comissões"
					icon={BadgeDollarSign}
				/>
			</div>
		</section>
	);
}
