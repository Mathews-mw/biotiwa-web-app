'use client';

import type { ReactNode } from 'react';

import { ShieldX } from 'lucide-react';

import { useAuthSession } from '@/features/auth/hooks/use-auth-session';

interface Props {
	children: ReactNode;
}

export function AdminGuard({ children }: Props) {
	const { user } = useAuthSession();

	if (!user || user.role !== 'ADMIN') {
		return (
			<div className="flex min-h-125 items-center justify-center">
				<div className="max-w-md text-center">
					<ShieldX className="mx-auto mb-4 size-10" />

					<h1 className="text-xl font-semibold">Acesso restrito</h1>

					<p className="text-muted-foreground mt-2 text-sm">Você não possui permissão para acessar esta área.</p>
				</div>
			</div>
		);
	}

	// return <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-8">{children}</div>;
	return children;
}
