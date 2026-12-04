'use client';

import { AlertCircle, RefreshCw } from 'lucide-react';

import { Button } from '@/components/ui/button';

interface AdminOrderDetailsErrorProps {
	onRetry: () => void;
	onClose?: () => void;
	message?: string;
}

export function AdminOrderDetailsError({
	onRetry,
	onClose,
	message = 'Não foi possível carregar os detalhes deste pedido.',
}: AdminOrderDetailsErrorProps) {
	return (
		<div className="flex h-full min-h-100 items-center justify-center px-6">
			<div className="flex max-w-sm flex-col items-center text-center">
				<div className="bg-destructive/10 flex size-12 items-center justify-center rounded-full">
					<AlertCircle className="text-destructive size-6" />
				</div>

				<h3 className="mt-4 font-semibold">Erro ao carregar pedido</h3>

				<p className="text-muted-foreground mt-2 text-sm leading-6">{message}</p>

				<div className="mt-6 flex flex-wrap justify-center gap-2">
					<Button type="button" onClick={onRetry}>
						<RefreshCw className="size-4" />
						Tentar novamente
					</Button>

					{onClose && (
						<Button type="button" variant="outline" onClick={onClose}>
							Fechar
						</Button>
					)}
				</div>
			</div>
		</div>
	);
}
