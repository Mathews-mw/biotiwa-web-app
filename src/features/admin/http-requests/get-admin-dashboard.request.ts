import { clientApi } from '@/lib/http/client-api';

import { type SearchParamsOption } from 'ky';
import type { IAdminDashboard } from '../types/admin.types';

interface IRequest {
	days?: number;
}

type IResponse = IAdminDashboard;

export async function getAdminDashboardRequest({ days }: IRequest): Promise<IResponse> {
	const params = {
		days,
	};

	const cleanParams = Object.fromEntries(Object.entries(params).filter(([_, v]) => v != null)) as SearchParamsOption;

	const response = await clientApi
		.get('admin/dashboard', {
			searchParams: cleanParams,
		})
		.json<IResponse>();

	return response;
}
