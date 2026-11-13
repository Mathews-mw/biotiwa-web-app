import { clientApi } from '@/lib/http/client-api';

import { IAffiliateDetails } from '../types/affiliate.types';

interface IRequest {
	affiliateId: string;
}

type IResponse = IAffiliateDetails;

export async function getAffiliateDetailsRequest({ affiliateId }: IRequest): Promise<IResponse> {
	const response = await clientApi.get(`affiliates/${affiliateId}/details`).json<IResponse>();

	return response;
}
