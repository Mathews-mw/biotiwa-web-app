import type { IPaymentStatus } from '../types/payment.types';

export function getPaymentStatusText({
	status,
	locale = 'pt-BR',
}: {
	status: IPaymentStatus;
	locale: 'pt-BR' | 'en-US';
}): string {
	switch (status) {
		case 'PENDING':
			return locale === 'pt-BR' ? 'Pendente' : 'Pending';

		case 'PAID':
			return locale === 'pt-BR' ? 'Pago' : 'Paid';

		case 'EXPIRED':
			return locale === 'pt-BR' ? 'Expirado' : 'Expired';

		case 'CANCELED':
			return locale === 'pt-BR' ? 'Cancelado' : 'Canceled';

		case 'REFUNDED':
			return locale === 'pt-BR' ? 'Reembolsado' : 'Refunded';

		case 'FAILED':
			return locale === 'pt-BR' ? 'Falhou' : 'Failed';

		default:
			return locale === 'pt-BR' ? 'Pendente' : 'Pending';
	}
}
