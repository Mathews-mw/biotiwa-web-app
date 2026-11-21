import Link from 'next/link';

import type { IAdminDashboardRecentOrder } from '../../types/admin.types';

import { priceFormatter } from '@/utils/price-formatter';

import { Button } from '@/components/ui/button';
import { OrderStatusBadge } from '@/features/order/components/order-status-badge';
import { PaymentStatusBadge } from '@/features/payment/components/payment-status-badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface Props {
	orders: IAdminDashboardRecentOrder[];
}

export function AdminDashboardRecentOrders({ orders }: Props) {
	if (orders.length === 0) {
		return (
			<section className="space-y-4">
				<div>
					<h2 className="text-lg font-semibold">Pedidos recentes</h2>

					<p className="text-muted-foreground text-sm">Últimos pedidos realizados na plataforma.</p>
				</div>

				<div className="flex min-h-40 items-center justify-center rounded-xl border border-dashed">
					<p className="text-muted-foreground text-sm">Nenhum pedido encontrado.</p>
				</div>
			</section>
		);
	}

	return (
		<section className="space-y-4">
			<div className="flex items-center justify-between gap-4">
				<div>
					<h2 className="text-lg font-semibold">Pedidos recentes</h2>

					<p className="text-muted-foreground text-sm">Últimos pedidos realizados na plataforma.</p>
				</div>

				<Button asChild variant="outline">
					<Link href="/admin/orders">Ver todos</Link>
				</Button>
			</div>

			<div className="overflow-hidden rounded-xl border">
				<Table>
					<TableHeader className="bg-muted">
						<TableRow>
							<TableHead></TableHead>

							<TableHead>Cliente</TableHead>

							<TableHead>Pedido</TableHead>

							<TableHead>Status</TableHead>

							<TableHead>Pagamento</TableHead>

							<TableHead>Total</TableHead>

							<TableHead>Data</TableHead>
						</TableRow>
					</TableHeader>

					<TableBody>
						{orders.map((order) => (
							<TableRow key={order.id}>
								<TableHead></TableHead>

								<TableCell>
									<div>
										<p className="font-medium">{order.customer.name ?? 'Sem nome'}</p>

										<p className="text-muted-foreground text-xs">{order.customer.email}</p>
									</div>
								</TableCell>

								<TableCell className="max-w-28 truncate font-mono text-xs">{order.id}</TableCell>

								<TableCell>
									<OrderStatusBadge status={order.status} />
								</TableCell>

								<TableCell>
									{order.payment_status ? <PaymentStatusBadge status={order.payment_status} /> : '--'}
								</TableCell>

								<TableCell>{priceFormatter({ value: order.total_amount, currency: order.currency })}</TableCell>

								<TableCell>
									{new Intl.DateTimeFormat('pt-BR', {
										dateStyle: 'short',
									}).format(new Date(order.created_at))}
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</div>
		</section>
	);
}
