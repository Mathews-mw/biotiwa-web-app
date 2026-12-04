import { clientApi } from '@/lib/http/client-api';

import { type SearchParamsOption } from 'ky';
import type { IAdminAffiliate } from '../types/admin.types';
import type { IPagination } from '@/core/types/pagination.types';
import type { IAffiliateStatus, IAffiliateType } from '@/features/affiliate/types/affiliate.types';

interface IRequest {
	page?: number;
	perPage?: number | string;
	search?: string;
	status?: IAffiliateStatus;
	type?: IAffiliateType;
}

type IResponse = {
	pagination: IPagination;
	affiliates: Array<IAdminAffiliate>;
};

export async function listAdminAffiliatesRequest({
	page,
	perPage,
	search,
	status,
	type,
}: IRequest): Promise<IResponse> {
	const params = {
		page,
		per_page: perPage,
		search,
		status,
		type,
	};

	const cleanParams = Object.fromEntries(Object.entries(params).filter(([_, v]) => v != null)) as SearchParamsOption;

	const response = await clientApi
		.get('admin/affiliates', {
			searchParams: cleanParams,
		})
		.json<IResponse>();

	return response;
}
