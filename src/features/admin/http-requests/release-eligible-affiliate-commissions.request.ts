import { clientApi } from '@/lib/http/client-api';

import type { IReleasedCommission } from '../types/admin.types';

export interface IReleaseEligibleAffiliateCommissionsResponse {
	analyzed_at: Date;
	released_count: number;
	released_commissions: IReleasedCommission[];
}

type IResponse = IReleaseEligibleAffiliateCommissionsResponse;

export async function releaseEligibleAffiliateCommissionsRequest(
	options: { headers?: Record<string, string> } = {}
): Promise<IResponse> {
	const { headers } = options;

	const headersOptions: Record<string, string> = { ...headers };

	const response = await clientApi
		.post('admin/affiliates/commissions/release-eligible', {
			headers: headersOptions,
		})
		.json<IResponse>();

	return response;
}
