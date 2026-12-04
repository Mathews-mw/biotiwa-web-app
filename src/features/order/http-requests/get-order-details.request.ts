import { clientApi } from '@/lib/http/client-api';

import type { IOrderDetails } from '../types/order.types';

interface IRequest {
	orderId: string;
}

type IResponse = IOrderDetails;

export async function getOrderDetailsRequest({ orderId }: IRequest): Promise<IResponse> {
	const response = await clientApi.get(`orders/${orderId}/details`).json<IResponse>();

	return response;
}
