import { clientApi } from '@/lib/http/client-api';
import type { IAdminAffiliateDetails } from '../types/admin.types';

interface IRequest {
	affiliateId: string;
}

type IResponse = IAdminAffiliateDetails;

export async function getAdminAffiliateDetailsRequest({ affiliateId }: IRequest): Promise<IResponse> {
	const response = await clientApi.get(`admin/affiliates/${affiliateId}/details`).json<IResponse>();

	return response;
}
