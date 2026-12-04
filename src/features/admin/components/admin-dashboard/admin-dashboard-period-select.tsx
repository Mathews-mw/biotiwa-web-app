'use client';

import { AdminDashboardPeriod, adminDashboardPeriods } from '../../constants/admin-dashboard-periods';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface IProps {
	value: AdminDashboardPeriod;
	disabled?: boolean;
	onValueChange: (value: AdminDashboardPeriod) => void;
}

export function AdminDashboardPeriodSelect({ value, disabled, onValueChange }: IProps) {
	return (
		<Select
			value={String(value)}
			onValueChange={(value) => onValueChange(Number(value) as AdminDashboardPeriod)}
			disabled={disabled}
		>
			<SelectTrigger className="w-35">
				<SelectValue />
			</SelectTrigger>

			<SelectContent>
				{adminDashboardPeriods.map((period) => (
					<SelectItem key={period.value} value={String(period.value)}>
						{period.label}
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	);
}
