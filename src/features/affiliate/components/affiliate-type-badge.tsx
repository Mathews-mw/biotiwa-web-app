import type { IAffiliateType } from '../types/affiliate.types';

import { Badge } from '@/components/ui/badge';

interface IProps {
	type: IAffiliateType;
}

const labels: Record<IAffiliateType, string> = {
	PROMOTER: 'Promoter',
	RESELLER: 'Revendedor',
};

export function AffiliateTypeBadge({ type }: IProps) {
	return <Badge variant="secondary">{labels[type]}</Badge>;
}
