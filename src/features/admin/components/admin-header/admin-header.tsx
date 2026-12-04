'use client';

import { usePathname, useRouter } from 'next/navigation';

import { TabItem } from './tab-item';
import * as Tabs from '@radix-ui/react-tabs';
import { BadgeDollarSign, LayoutDashboard, ShoppingBag, Users } from 'lucide-react';

const adminNavigationItems = [
	{
		value: 'dashboard',
		label: 'Dashboard',
		href: '/admin',
		icon: LayoutDashboard,
	},
	{
		value: 'affiliates',
		label: 'Afiliados',
		href: '/admin/affiliates',
		icon: Users,
	},
	{
		value: 'commissions',
		label: 'Comissões',
		href: '/admin/commissions',
		icon: BadgeDollarSign,
	},
	{
		value: 'orders',
		label: 'Pedidos',
		href: '/admin/orders',
		icon: ShoppingBag,
	},
] as const;

type AdminNavigationValue = (typeof adminNavigationItems)[number]['value'];

function getActiveAdminTab(pathname: string): AdminNavigationValue {
	if (pathname.startsWith('/admin/affiliates')) {
		return 'affiliates';
	}

	if (pathname.startsWith('/admin/commissions')) {
		return 'commissions';
	}

	if (pathname.startsWith('/admin/orders')) {
		return 'orders';
	}

	return 'dashboard';
}

export function AdminHeader() {
	const router = useRouter();

	const pathname = usePathname();

	const activeTab = getActiveAdminTab(pathname);

	function handleValueChange(value: string) {
		const item = adminNavigationItems.find((item) => item.value === value);

		if (!item) {
			return;
		}

		router.push(item.href);
	}

	return (
		<Tabs.Root value={activeTab} onValueChange={handleValueChange} className="w-full">
			<div className="overflow-x-auto">
				<Tabs.List className="mt-6 flex w-full items-center gap-4 border-b border-zinc-200 dark:border-zinc-700">
					{adminNavigationItems.map((item) => {
						const isActive = activeTab === item.value;

						return (
							<TabItem key={item.value} value={item.value} title={item.label} icon={item.icon} isSelected={isActive} />
						);
					})}
				</Tabs.List>
			</div>
		</Tabs.Root>
	);
}
