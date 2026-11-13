'use client';

import { useState } from 'react';

import type { IAffiliateCommissionStatus } from '@/features/affiliate/types/affiliate.types';

import { priceFormatter } from '@/utils/price-formatter';
import { formatBasisPoints } from '@/features/promotion/helpers/format-basis';
import {
	useAdminAffiliateCommissionsQuery,
	useReleaseEligibleAffiliateCommissionsMutation,
} from '@/features/admin/hooks/use-admin-queries';

import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { AffiliateCommissionStatusBadge } from '@/features/affiliate/components/affiliate-commission-status-badge';
import { BackButton } from '@/components/back-button';

const PER_PAGE = 20;

export default function AdminCommissionsPage() {
	const [status, setStatus] = useState<IAffiliateCommissionStatus | undefined>();

	const [eligibleOnly, setEligibleOnly] = useState(false);

	const [page, setPage] = useState(1);

	const commissionsQuery = useAdminAffiliateCommissionsQuery({});

	const releaseMutation = useReleaseEligibleAffiliateCommissionsMutation();

	if (commissionsQuery.isError) {
		return (
			<div>
				<span>Ocorreu um erro ao carregar os dados</span>
			</div>
		);
	}

	if (commissionsQuery.isPending && !commissionsQuery.data) {
		return <div>Carregando dados...</div>;
	}

	const { commissions, pagination } = commissionsQuery.data;

	async function handleRelease() {
		const result = await releaseMutation.mutateAsync();

		/*
		 * Aqui você pode usar seu
		 * toast preferido.
		 */
		// console.log(`${result.releasedCount} commission(s) released`);
	}

	return (
		<div className="space-y-6">
			<div className="flex flex-wrap items-start justify-between gap-4">
				<div className="flex w-full items-center justify-between">
					<h1 className="text-2xl font-semibold">Comissões</h1>
					<BackButton />
				</div>

				<p className="text-muted-foreground text-sm">Acompanhe e libere comissões do programa de afiliados.</p>
			</div>

			<div className="flex flex-wrap gap-3">
				{/* <CommissionStatusFilter
					value={status}
					onChange={(value) => {
						setStatus(value);
						setPage(1);
					}}
				/> */}

				<div className="flex w-full items-center justify-between">
					<div className="flex items-center gap-2">
						<Checkbox
							id="eligible-only"
							checked={eligibleOnly}
							onCheckedChange={(checked) => {
								setEligibleOnly(checked === true);

								setPage(1);
							}}
						/>

						<Label htmlFor="eligible-only">Somente elegíveis</Label>
					</div>
					<Button onClick={handleRelease} disabled>
						{releaseMutation.isPending ? 'Liberando...' : 'Liberar elegíveis'}
					</Button>
				</div>
			</div>

			{commissions.length === 0 ? (
				<div>
					<span>Nenhuma comissão encontrada</span>
					<p>Não existem comissões para os filtros selecionados.</p>
				</div>
			) : (
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>Afiliado</TableHead>
							<TableHead>Pedido</TableHead>
							<TableHead>Código</TableHead>
							<TableHead>Base</TableHead>
							<TableHead>Comissão</TableHead>
							<TableHead>Disponível em</TableHead>
							<TableHead>Status</TableHead>
						</TableRow>
					</TableHeader>

					<TableBody>
						{commissions.map((commission) => (
							<TableRow key={commission.id}>
								<TableCell>
									<div>
										<p className="font-medium">{commission.affiliate.name ?? 'Sem nome'}</p>

										<p className="text-muted-foreground text-xs">{commission.affiliate.email}</p>
									</div>
								</TableCell>
								<TableCell className="font-mono text-xs">{commission.order_id}</TableCell>
								<TableCell>{commission.promotion_code}</TableCell>
								<TableCell>
									{priceFormatter({ value: commission.commission_base_amount / 100, currency: commission.currency })}
								</TableCell>
								<TableCell>
									<div>
										<p>
											{priceFormatter({ value: commission.commission_amount / 100, currency: commission.currency })}
										</p>

										<p className="text-muted-foreground text-xs">{formatBasisPoints(commission.commission_rate)}</p>
									</div>
								</TableCell>
								<TableCell>
									{commission.available_at
										? new Intl.DateTimeFormat('pt-BR').format(new Date(commission.available_at))
										: '-'}
								</TableCell>
								<TableCell>
									<div className="flex items-center gap-2">
										<AffiliateCommissionStatusBadge status={commission.status} />

										{commission.eligible_for_release && <Badge variant="outline">Elegível</Badge>}
									</div>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			)}

			{/* <AdminPagination page={page} total={pagination.total} perPage={PER_PAGE} onPageChange={setPage} /> */}
		</div>
	);
}
