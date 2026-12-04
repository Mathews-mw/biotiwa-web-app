'use client';

import Link from 'next/link';
import { useState } from 'react';

import type { AdminDashboardPeriod } from '@/features/admin/constants/admin-dashboard-periods';

import { useAdminDashboardQuery } from '@/features/admin/hooks/use-admin-queries';

import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AdminErrorState } from '@/features/admin/components/admin-error-state';
import { AdminDashboardMetrics } from '@/features/admin/components/admin-dashboard/admin-dashboard-metrics';
import { AdminDashboardSkeleton } from '@/features/admin/components/admin-dashboard/admin-dashboard-skeleton';
import { AdminDashboardAttention } from '@/features/admin/components/admin-dashboard/admin-dashboard-attention';
import { AdminDashboardRecentOrders } from '@/features/admin/components/admin-dashboard/admin-dashboard-recent-orders';

import { BadgeDollarSign, Info, LoaderCircle, ShoppingBag, Users } from 'lucide-react';
import { AdminDashboardPeriodSelect } from '@/features/admin/components/admin-dashboard/admin-dashboard-period-select';
import { Label } from '@/components/ui/label';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

const adminSections = [
	{
		title: 'Afiliados',
		description: 'Revise solicitações e acompanhe os afiliados da plataforma.',
		href: '/admin/affiliates',
		icon: Users,
	},
	{
		title: 'Comissões',
		description: 'Acompanhe e libere comissões de afiliados.',
		href: '/admin/commissions',
		icon: BadgeDollarSign,
	},
	{
		title: 'Pedidos',
		description: 'Consulte os pedidos realizados na loja.',
		href: '/admin/orders',
		icon: ShoppingBag,
	},
];

export default function AdminPage() {
	const [days, setDays] = useState<AdminDashboardPeriod>(30);

	const dashboardQuery = useAdminDashboardQuery({ days });

	if (dashboardQuery.isPending) {
		return <AdminDashboardSkeleton />;
	}

	if (dashboardQuery.isError) {
		return <AdminErrorState onRetry={() => dashboardQuery.refetch()} />;
	}

	const dashboard = dashboardQuery.data;

	return (
		<div className="space-y-8">
			<div>
				<h1 className="text-2xl font-semibold">Administração</h1>

				<p className="text-muted-foreground mt-1">Acompanhe e gerencie as principais operações da plataforma.</p>
			</div>

			<div className="flex flex-col gap-2">
				<div className="flex items-center gap-2">
					<Label>Período</Label>
					<Tooltip>
						<TooltipTrigger>
							<Info className="size-4" />
						</TooltipTrigger>
						<TooltipContent>
							<p>Representa o período de dias selecionados para a exibição das métricas do dashboard</p>
						</TooltipContent>
					</Tooltip>
				</div>

				<div className="flex items-center gap-2">
					<AdminDashboardPeriodSelect value={days} onValueChange={setDays} />
					{dashboardQuery.isFetching && <LoaderCircle className="text-muted-foreground animate-spin" />}
				</div>
			</div>

			<AdminDashboardMetrics dashboard={dashboard} />

			<Separator />

			<AdminDashboardAttention dashboard={dashboard} />

			<Separator />

			<AdminDashboardRecentOrders orders={dashboard.recent_orders} />

			<Separator />

			<div className="grid gap-4 md:grid-cols-3">
				{adminSections.map((section) => {
					const Icon = section.icon;

					return (
						<Link key={section.href} href={section.href}>
							<Card className="hover:bg-muted/50 h-full transition-colors">
								<CardHeader>
									<Icon className="size-6" />

									<CardTitle>{section.title}</CardTitle>
								</CardHeader>

								<CardContent>
									<p className="text-muted-foreground text-sm">{section.description}</p>
								</CardContent>
							</Card>
						</Link>
					);
				})}
			</div>
		</div>
	);
}
