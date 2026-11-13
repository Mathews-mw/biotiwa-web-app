'use client';

import z from 'zod';
import { toast } from 'sonner';
import { useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import type { IAdminAffiliate } from '@/features/admin/types/admin.types';
import type { IApprovalAffiliateDecision } from '@/features/admin/actions/approval-affiliate.actions';

import { useAdminAffiliatesQuery, useApprovalAffiliateMutation } from '@/features/admin/hooks/use-admin-queries';

import { Pagination } from '@/components/pagination';
import { AdminAffiliatesTable } from '@/features/admin/components/admin-affiliates-table/admin-affiliates-table';
import { RejectAffiliateDialog } from '@/features/admin/components/admin-affiliates-table/reject-affiliate-dialog';
import { ApproveAffiliateDialog } from '@/features/admin/components/admin-affiliates-table/approve-affiliate-dialog';
import { AdminAffiliateTableFilters } from '@/features/admin/components/admin-affiliates-table/admin-affiliate-table-filters';
import { AdminAffiliateDetailsSheet } from '@/features/admin/components/admin-affiliates-table/affiliate-details-sheet/admin-affiliate-details-sheet';
import { BackButton } from '@/components/back-button';

export default function AdminAffiliatesPage() {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	const pathname = usePathname();
	const { replace } = useRouter();

	const currentPageParams = z.coerce.number().parse(searchParams.get('page') ?? '1');
	const perPageParams = z.union([z.literal('all'), z.coerce.number()]).parse(searchParams.get('perPage') ?? '10');
	const searchQueryParams = searchParams.get('search') ?? undefined;
	const statusParams = searchParams.get('status') ?? undefined;
	const typeParams = searchParams.get('type') ?? undefined;

	const [isOpenApproveDialog, setIsOpenApproveDialog] = useState(false);
	const [isOpenRejectDialog, setIsOpenRejectDialog] = useState(false);
	const [isOpenDetailsDialog, setIsOpenDetailsDialog] = useState(false);
	const [selectedAffiliate, setSelectedAffiliate] = useState<IAdminAffiliate | null>(null);

	const affiliatesQuery = useAdminAffiliatesQuery({
		page: currentPageParams,
		perPage: perPageParams,
		search: searchQueryParams,
		status: statusParams ? (statusParams === 'all' ? undefined : statusParams) : undefined,
		type: typeParams ? (typeParams === 'all' ? undefined : typeParams) : undefined,
	});

	const approvalMutation = useApprovalAffiliateMutation();

	function handlePaginate(page: number) {
		params.set('page', page.toString());
		replace(`${pathname}?${params.toString()}`);
	}

	async function handleApprovalAffiliate(action: IApprovalAffiliateDecision) {
		if (!selectedAffiliate) return;

		const result = await approvalMutation.mutateAsync({ affiliateId: selectedAffiliate.id, decision: action });

		if (!result.success) {
			toast.error(result.message);
			return;
		}

		toast.success(result.message);

		setIsOpenApproveDialog(false);
		setIsOpenRejectDialog(false);
		setSelectedAffiliate(null);
	}

	return (
		<>
			<div className="space-y-6">
				<div>
					<div className="flex w-full items-center justify-between">
						<h1 className="text-2xl font-semibold">Afiliados</h1>
						<BackButton />
					</div>

					<p className="text-muted-foreground text-sm">Gerencie os participantes do programa de afiliados.</p>
				</div>

				<AdminAffiliateTableFilters isFetching={affiliatesQuery.isFetching} />

				<AdminAffiliatesTable
					isLoading={affiliatesQuery.isFetching}
					adminAffiliates={affiliatesQuery.data?.affiliates ?? []}
					onOpenDetailsDialog={() => setIsOpenDetailsDialog(!isOpenDetailsDialog)}
					onOpenApproveDialog={() => setIsOpenApproveDialog(!isOpenApproveDialog)}
					onOpenRejectDialog={() => setIsOpenRejectDialog(!isOpenRejectDialog)}
					onSelectItem={(affiliate) => setSelectedAffiliate(affiliate)}
				/>

				{affiliatesQuery.data && (
					<div className="flex w-full justify-end">
						<Pagination
							currentPage={affiliatesQuery.data.pagination.page}
							perPage={affiliatesQuery.data.pagination.per_page}
							totalCount={affiliatesQuery.data.pagination.total_occurrences}
							totalPages={affiliatesQuery.data.pagination.total_pages}
							onPageChange={(page) => handlePaginate(page)}
						/>
					</div>
				)}
			</div>

			<ApproveAffiliateDialog
				isLoading={approvalMutation.isPending}
				isOpen={isOpenApproveDialog}
				onOpen={setIsOpenApproveDialog}
				onAprove={() => handleApprovalAffiliate('APPROVE')}
				affiliate={selectedAffiliate}
				onDismissAffiliateSelection={() => setSelectedAffiliate(null)}
			/>

			<RejectAffiliateDialog
				isLoading={approvalMutation.isPending}
				isOpen={isOpenRejectDialog}
				affiliate={selectedAffiliate}
				onOpen={setIsOpenRejectDialog}
				onAprove={() => handleApprovalAffiliate('REJECT')}
				onDismissAffiliateSelection={() => setSelectedAffiliate(null)}
			/>

			<AdminAffiliateDetailsSheet
				isOpen={isOpenDetailsDialog}
				affiliate={selectedAffiliate}
				onOpen={setIsOpenDetailsDialog}
				onDismissAffiliateSelection={() => setSelectedAffiliate(null)}
			/>
		</>
	);
}
