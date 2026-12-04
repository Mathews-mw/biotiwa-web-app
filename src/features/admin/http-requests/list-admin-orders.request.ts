import { clientApi } from '@/lib/http/client-api';

import { type SearchParamsOption } from 'ky';
import type { IAdminOrder } from '../types/admin.types';
import type { IPagination } from '@/core/types/pagination.types';
import type { IOrderStatus } from '@/features/order/types/order.types';
import type { IPaymentStatus } from '@/features/payment/types/payment.types';

interface IRequest {
	page?: number;
	perPage?: number | string;
	search?: string;
	status?: IOrderStatus;
	paymentStatus?: IPaymentStatus;
	createdFrom?: Date;
	createdTo?: Date;
}

type IResponse = {
	pagination: IPagination;
	orders: Array<IAdminOrder>;
};

export async function listAdminOrdersRequest({
	page,
	perPage,
	search,
	status,
	paymentStatus,
	createdFrom,
	createdTo,
}: IRequest): Promise<IResponse> {
	const params = {
		page,
		per_page: perPage,
		search,
		status,
		payment_status: paymentStatus,
		created_from: createdFrom,
		created_to: createdTo,
	};

	const cleanParams = Object.fromEntries(Object.entries(params).filter(([_, v]) => v != null)) as SearchParamsOption;

	const response = await clientApi
		.get('admin/orders', {
			searchParams: cleanParams,
		})
		.json<IResponse>();

	return response;
}
