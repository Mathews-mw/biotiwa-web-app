import type { ReactNode } from 'react';

import { AdminGuard } from '@/features/admin/components/admin-guard';
import { AdminHeader } from '@/features/admin/components/admin-header';

export default function AdminLayout({ children }: { children: ReactNode }) {
	return (
		<>
			<AdminHeader />
			<AdminGuard>{children}</AdminGuard>
		</>
	);
}
