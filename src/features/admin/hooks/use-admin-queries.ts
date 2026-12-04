import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { IOrderStatus } from '@/features/order/types/order.types';
import type { IPaymentStatus } from '@/features/payment/types/payment.types';
import type { ICurrencyCode } from '@/features/commerce/types/commerce-entity-types';
import type {
	IAffiliateCommissionStatus,
	IAffiliateStatus,
	IAffiliateType,
} from '@/features/affiliate/types/affiliate.types';

import { adminQueryKeys } from '../queries/admin-query-keys';
import { approvalAffiliateAction } from '../actions/approval-affiliate.actions';
import { listAdminOrdersRequest } from '../http-requests/list-admin-orders.request';
import { listAdminAffiliatesRequest } from '../http-requests/list-admin-affiliates.request';
import { getAdminAffiliateDetailsRequest } from '../http-requests/get-admin-affiliate-details.request';
import { listAdminAffiliateCommissionsRequest } from '../http-requests/list-admin-affiliate-commissions.request';
import { releaseEligibleAffiliateCommissionsAction } from '../actions/release-eligible-affiliate-commissions.actions';
import { getAdminDashboardRequest } from '../http-requests/get-admin-dashboard.request';
import { AdminDashboardPeriod } from '../constants/admin-dashboard-periods';

export function useAdminAffiliatesQuery(params: {
	page?: number;
	perPage?: number | string;
	search?: string;
	status?: string;
	type?: string;
}) {
	return useQuery({
		queryKey: adminQueryKeys.affiliates({
			page: params.page,
			perPage: params.perPage,
			search: params.search,
			status: params.status,
			type: params.type,
		}),
		queryFn: () =>
			listAdminAffiliatesRequest({
				page: params.page,
				perPage: params.perPage,
				search: params.search,
				status: params.status ? (params.status as IAffiliateStatus) : undefined,
				type: params.type ? (params.type as IAffiliateType) : undefined,
			}),
		placeholderData: keepPreviousData,
	});
}

export function useAdminAffiliateCommissionsQuery(params: {
	page?: number;
	perPage?: number | string;
	search?: string;
	status?: string;
	currency?: string;
	eligibleOnly?: boolean;
}) {
	return useQuery({
		queryKey: adminQueryKeys.affiliatesCommissions({
			page: params.page,
			perPage: params.perPage,
			search: params.search,
			status: params.status,
			currency: params.currency,
			eligibleOnly: params.eligibleOnly,
		}),
		queryFn: () =>
			listAdminAffiliateCommissionsRequest({
				page: params.page,
				perPage: params.perPage,
				search: params.search,
				status: params.status ? (params.status as IAffiliateCommissionStatus) : undefined,
				currency: params.currency ? (params.currency as ICurrencyCode) : undefined,
				eligibleOnly: params.eligibleOnly,
			}),
		placeholderData: keepPreviousData,
	});
}

export function useAdminOrdersQuery(params: {
	page?: number;
	perPage?: number | string;
	search?: string;
	status?: string;
	paymentStatus?: string;
	createdFrom?: Date;
	createdTo?: Date;
}) {
	return useQuery({
		queryKey: adminQueryKeys.orders({
			page: params.page,
			perPage: params.perPage,
			search: params.search,
			status: params.status,
			paymentStatus: params.paymentStatus,
			createdFrom: params.createdFrom,
			createdTo: params.createdTo,
		}),
		queryFn: () =>
			listAdminOrdersRequest({
				page: params.page,
				perPage: params.perPage,
				search: params.search,
				status: params.status ? (params.status as IOrderStatus) : undefined,
				paymentStatus: params.paymentStatus ? (params.paymentStatus as IPaymentStatus) : undefined,
				createdFrom: params.createdFrom,
				createdTo: params.createdTo,
			}),
		placeholderData: keepPreviousData,
	});
}

export function useAdminDashboardQuery({ days = 30 }: { days?: AdminDashboardPeriod }) {
	return useQuery({
		queryKey: adminQueryKeys.dashboard(days),
		queryFn: () => getAdminDashboardRequest({ days }),
		staleTime: 30_000,
		placeholderData: keepPreviousData,
	});
}

export function useAdminAffiliateDetailsDetailsQuery(params: { affiliateId: string; enabled: boolean }) {
	return useQuery({
		queryKey: adminQueryKeys.affiliateDetails(params.affiliateId),
		queryFn: () =>
			getAdminAffiliateDetailsRequest({
				affiliateId: params.affiliateId,
			}),
		enabled: params.enabled,
	});
}

export function useApprovalAffiliateMutation() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: approvalAffiliateAction,
		onSuccess: async () => {
			await queryClient.invalidateQueries({
				queryKey: adminQueryKeys.all,
			});
		},
	});
}

export function useReleaseEligibleAffiliateCommissionsMutation() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: releaseEligibleAffiliateCommissionsAction,
		onSuccess: async () => {
			await queryClient.invalidateQueries({
				queryKey: adminQueryKeys.all,
			});
		},
	});
}
