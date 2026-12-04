import { clientApi } from '@/lib/http/client-api';

import { type SearchParamsOption } from 'ky';
import type { IPagination } from '@/core/types/pagination.types';
import type { IAdminAffiliateCommission } from '../types/admin.types';
import type { ICurrencyCode } from '@/features/commerce/types/commerce-entity-types';
import type { IAffiliateCommissionStatus } from '@/features/affiliate/types/affiliate.types';

interface IRequest {
	page?: number;
	perPage?: number | string;
	search?: string;
	status?: IAffiliateCommissionStatus;
	currency?: ICurrencyCode;
	eligibleOnly?: boolean;
}

type IResponse = {
	pagination: IPagination;
	commissions: Array<IAdminAffiliateCommission>;
};

export async function listAdminAffiliateCommissionsRequest({
	page,
	perPage,
	search,
	status,
	currency,
	eligibleOnly,
}: IRequest): Promise<IResponse> {
	const params = {
		page,
		per_page: perPage,
		search,
		status,
		currency,
		eligible_only: eligibleOnly,
	};

	const cleanParams = Object.fromEntries(Object.entries(params).filter(([_, v]) => v != null)) as SearchParamsOption;

	const response = await clientApi
		.get('admin/affiliates/commissions', {
			searchParams: cleanParams,
		})
		.json<IResponse>();

	return response;
}
