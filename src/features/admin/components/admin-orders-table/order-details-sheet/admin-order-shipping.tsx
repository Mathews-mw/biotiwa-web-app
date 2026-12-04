import type { IOrderDetails } from '@/features/order/types/order.types';

import { OrderDetailsSection } from './order-details-section';

export function AdminOrderShipping({
	address,
	rate,
}: {
	address: IOrderDetails['order']['order_shipping_address'];
	rate: IOrderDetails['order']['order_shipping_rate'];
}) {
	if (!address) {
		return null;
	}

	return (
		<OrderDetailsSection title="Entrega">
			<div className="space-y-4">
				<div>
					<p className="text-sm">
						{address.street}, {address.number}
					</p>

					{address.complement && <p className="text-sm">{address.complement}</p>}

					<p className="text-muted-foreground text-sm">
						{address.district} — {address.city}/{address.state}
					</p>

					<p className="text-muted-foreground text-sm">CEP {address.zip_code}</p>
				</div>

				{rate && (
					<div className="flex flex-col gap-2 border-t pt-4">
						<div className="grid grid-cols-2">
							<div className="flex flex-col">
								<span className="text-muted-foreground text-xs">Provedor</span>
								<span>{rate.provider}</span>
							</div>

							<div className="flex flex-col">
								<span className="text-muted-foreground text-xs">Previsão</span>
								<span>Até {rate.estimated_days}</span>
							</div>
						</div>

						<div className="grid grid-cols-2">
							<div className="flex flex-col">
								<span className="text-muted-foreground text-xs">Serviço</span>
								<span>{rate.service_name}</span>
							</div>

							<div className="flex flex-col">
								<span className="text-muted-foreground text-xs">Entregador</span>
								<span>{rate.carrier_name}</span>
							</div>
						</div>
					</div>
				)}
			</div>
		</OrderDetailsSection>
	);
}
