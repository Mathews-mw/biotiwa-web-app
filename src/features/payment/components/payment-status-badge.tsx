import { ComponentProps } from 'react';
import { VariantProps, tv } from 'tailwind-variants';
import { getPaymentStatusText } from '../helpers/get-order-status-text';

import type { IPaymentStatus } from '../types/payment.types';

const paymentStatus = tv({
	base: 'flex h-min w-min items-center justify-center text-nowrap rounded-sm px-2 py-px',
	variants: {
		status: {
			PENDING: 'bg-orange-200 text-orange-700',
			PAID: 'bg-emerald-200 text-emerald-700',
			FAILED: 'bg-red-200 text-red-700',
			CANCELED: 'bg-red-200 text-red-700',
			EXPIRED: 'bg-amber-200 text-amber-700',
			REFUNDED: 'bg-gray-200 text-gray-700',
		},
	},

	defaultVariants: {
		status: 'PENDING',
	},
});

export type StatusProps = ComponentProps<'div'> & VariantProps<typeof paymentStatus>;

export function PaymentStatusBadge({ status, className, ...props }: StatusProps) {
	const paymentStatusText = getPaymentStatusText({ status: status as IPaymentStatus, locale: 'pt-BR' });

	return (
		<div className={paymentStatus({ status, className })} {...props}>
			<span className="text-xs font-bold">{paymentStatusText}</span>
		</div>
	);
}
