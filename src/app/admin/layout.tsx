import type { ReactNode } from 'react';

import { CommonHeader } from '@/components/common-header';
import { AdminGuard } from '@/features/admin/components/admin-guard';
import { AdminHeader } from '@/features/admin/components/admin-header/admin-header';

export default function AdminLayout({ children }: { children: ReactNode }) {
	return (
		<div>
			<CommonHeader />

			<AdminGuard>
				<div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-8">
					<AdminHeader />
				</div>

				<main className="mx-auto w-full max-w-7xl space-y-6 px-4 py-8">{children}</main>
			</AdminGuard>
		</div>
	);
}
