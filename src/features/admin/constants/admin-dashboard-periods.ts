export type AdminDashboardPeriod = 7 | 15 | 30 | 90;

export const adminDashboardPeriods: Array<{
	label: string;
	value: AdminDashboardPeriod;
}> = [
	{
		label: '7 dias',
		value: 7,
	},
	{
		label: '15 dias',
		value: 15,
	},
	{
		label: '30 dias',
		value: 30,
	},
	{
		label: '90 dias',
		value: 90,
	},
];
