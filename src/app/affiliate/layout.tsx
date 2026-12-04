import { ReactNode } from 'react';

import { CommonHeader } from '@/components/common-header';
import { AffiliateAreaGuard } from '@/features/affiliate/components/affiliate-area-guard';

export default function AffiliateLayout({ children }: { children: ReactNode }) {
	return (
		<>
			<CommonHeader />
			<AffiliateAreaGuard>{children}</AffiliateAreaGuard>
		</>
	);
}
