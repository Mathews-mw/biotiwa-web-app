import type { LucideIcon } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface IProps {
	title: string;
	value: React.ReactNode;
	description: React.ReactNode;
	icon: LucideIcon;
}

export function AdminDashboardMetricCard({ title, value, description, icon: Icon }: IProps) {
	return (
		<Card>
			<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle className="text-sm font-medium">{title}</CardTitle>

				<Icon className="text-muted-foreground size-4" />
			</CardHeader>

			<CardContent>
				<div className="text-2xl font-semibold tracking-tight">{value}</div>

				<div className="text-muted-foreground mt-1 text-xs">{description}</div>
			</CardContent>
		</Card>
	);
}
