'use client';

import z from 'zod';
import { useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import type { IAdminOrder } from '@/features/admin/types/admin.types';

import { useAdminOrdersQuery } from '@/features/admin/hooks/use-admin-queries';

import { Pagination } from '@/components/pagination';
import { BackButton } from '@/components/back-button';
import { AdminOrdersTable } from '@/features/admin/components/admin-orders-table/admin-orders-table';
import { AdminOrderTableFilters } from '@/features/admin/components/admin-orders-table/admin-order-table-filters';
import { AdminOrderDetailsSheet } from '@/features/admin/components/admin-orders-table/order-details-sheet/admin-order-details-sheet';

export default function AdminOrdersPage() {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	const pathname = usePathname();
	const { replace } = useRouter();

	const currentPageParams = z.coerce.number().parse(searchParams.get('page') ?? '1');
	const perPageParams = z.union([z.literal('all'), z.coerce.number()]).parse(searchParams.get('perPage') ?? '10');
	const searchQueryParams = searchParams.get('search') ?? undefined;
	const statusParams = searchParams.get('status') ?? undefined;
	const paymentStatusParams = searchParams.get('paymentStatus') ?? undefined;
	const dateFromParams = searchParams.get('dateFrom') ?? undefined;
	const dateToParams = searchParams.get('dateTo') ?? undefined;

	const [isOpenDetailsDialog, setIsOpenDetailsDialog] = useState(false);
	const [selectedOrder, setSelectedOrder] = useState<IAdminOrder | null>(null);

	const ordersQuery = useAdminOrdersQuery({
		page: currentPageParams,
		perPage: perPageParams,
		search: searchQueryParams,
		status: statusParams ? (statusParams === 'all' ? undefined : statusParams) : undefined,
		paymentStatus: paymentStatusParams ? (paymentStatusParams === 'all' ? undefined : paymentStatusParams) : undefined,
		createdFrom: dateFromParams ? new Date(dateFromParams) : undefined,
		createdTo: dateToParams ? new Date(dateToParams) : undefined,
	});

	function handlePaginate(page: number) {
		params.set('page', page.toString());
		replace(`${pathname}?${params.toString()}`);
	}

	return (
		<>
			<div className="space-y-6">
				<div className="flex w-full items-center justify-between">
					<h1 className="text-2xl font-semibold">Pedidos</h1>
					<BackButton />
				</div>

				<AdminOrderTableFilters isFetching={ordersQuery.isFetching} />

				<AdminOrdersTable
					isLoading={ordersQuery.isFetching}
					adminOrders={ordersQuery.data?.orders ?? []}
					onSelectItem={(order) => setSelectedOrder(order)}
					onOpenDetailsDialog={() => setIsOpenDetailsDialog(!isOpenDetailsDialog)}
				/>

				{ordersQuery.data && (
					<div className="flex w-full justify-end">
						<Pagination
							currentPage={ordersQuery.data.pagination.page}
							perPage={ordersQuery.data.pagination.per_page}
							totalCount={ordersQuery.data.pagination.total_occurrences}
							totalPages={ordersQuery.data.pagination.total_pages}
							onPageChange={(page) => handlePaginate(page)}
						/>
					</div>
				)}
			</div>

			<AdminOrderDetailsSheet
				isOpen={isOpenDetailsDialog}
				order={selectedOrder}
				onOpen={setIsOpenDetailsDialog}
				onDismissOrderSelection={() => setSelectedOrder(null)}
			/>
		</>
	);
}
