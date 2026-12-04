import { cn } from 'cn';
import { cva, type VariantProps } from 'class-variance-authority';

import type { IAffiliateStatus } from '../types/affiliate.types';

import { Badge } from '@/components/ui/badge';

interface IProps extends React.ComponentProps<'span'>, VariantProps<typeof badgeVariants> {
	status: IAffiliateStatus;
}

const labels: Record<IAffiliateStatus, string> = {
	ACTIVE: 'Ativo',
	PENDING: 'Em análise',
	SUSPENDED: 'Suspenso',
	INACTIVE: 'Inativo',
	REJECT: 'Rejeitado',
};

const badgeVariants = cva('', {
	variants: {
		variant: {
			ACTIVE: 'bg-blue-200 text-blue-600',
			PENDING: 'bg-amber-200 text-amber-600',
			REJECT: 'bg-orange-200 text-orange-600',
			SUSPENDED: '',
			INACTIVE: '',
		},
	},
	defaultVariants: {
		variant: 'ACTIVE',
	},
});

export function AffiliateStatusBadge({ status, variant, className, ...props }: IProps) {
	if (status === 'SUSPENDED' || status === 'INACTIVE') {
		return <Badge variant="destructive">{labels[status]}</Badge>;
	}

	return (
		<Badge variant="secondary" className={cn(badgeVariants({ variant }), className)} {...props}>
			{labels[status]}
		</Badge>
	);
}
