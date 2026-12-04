import { Label } from '@/components/ui/label';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { SheetClose, SheetContent, SheetFooter, SheetHeader } from '@/components/ui/sheet';

import { BadgeDollarSign, IdCard, Tags } from 'lucide-react';

export function SkeletonContentSheet() {
	return (
		<SheetContent showCloseButton={false}>
			<SheetHeader>
				<div className="flex w-full justify-between">
					<div className="flex items-center gap-4">
						<Avatar className="size-8">
							<Skeleton className="h-full w-full rounded-full" />
						</Avatar>

						<div className="flex w-full flex-col gap-2">
							<Skeleton className="h-3 w-30" />
							<Skeleton className="h-2 w-44" />
						</div>
					</div>

					<div className="flex flex-col gap-2">
						<Skeleton className="h-4 w-10" />
						<Skeleton className="h-4 w-16" />
					</div>
				</div>
			</SheetHeader>

			<Separator />

			<div className="no-scrollbar grid flex-1 auto-rows-min gap-6 overflow-y-auto px-4">
				<div className="flex flex-col gap-4">
					<div className="flex items-center gap-2">
						<IdCard />
						<Label>Credenciais</Label>
					</div>

					<div className="flex flex-col">
						<span className="text-muted-foreground">ID:</span>
						<div className="flex w-full items-center justify-between">
							<Skeleton className="h-3 w-44" />
						</div>
					</div>

					<div className="flex flex-col">
						<span className="text-muted-foreground">E-mail:</span>
						<div className="flex w-64 items-center justify-between">
							<Skeleton className="h-3 w-full" />
						</div>
					</div>

					<div className="flex flex-col">
						<span className="text-muted-foreground">Afiliado em:</span>
						<Skeleton className="h-3 w-36" />
					</div>
				</div>

				<Separator />

				<div className="flex flex-col gap-4">
					<div className="flex items-center gap-2">
						<BadgeDollarSign />
						<Label>Vendas (Resumo em BRL)</Label>
					</div>

					<section className="space-y-4">
						<Skeleton className="h-3 w-42" />

						<div className="grid grid-cols-2">
							<div className="flex flex-col">
								<span className="text-muted-foreground">Vendas:</span>
								<Skeleton className="h-3 w-28" />
							</div>

							<div className="flex flex-col">
								<span className="text-muted-foreground">Total vendido:</span>
								<Skeleton className="h-3 w-28" />
							</div>
						</div>

						<div className="grid grid-cols-2">
							<div className="flex flex-col">
								<span className="text-muted-foreground">Comissão acumulada:</span>
								<Skeleton className="h-3 w-28" />
							</div>

							<div className="flex flex-col">
								<span className="text-muted-foreground">Disponível:</span>
								<Skeleton className="h-3 w-28" />
							</div>
						</div>

						<div className="grid grid-cols-2">
							<div className="flex flex-col">
								<span className="text-muted-foreground">Pendente:</span>
								<Skeleton className="h-3 w-28" />
							</div>

							<div className="flex flex-col">
								<span className="text-muted-foreground">Já pago:</span>
								<Skeleton className="h-3 w-28" />
							</div>
						</div>
					</section>
				</div>

				<Separator />

				<div className="flex flex-col gap-4">
					<div className="flex items-center gap-2">
						<Tags />
						<Label>Códigos</Label>
					</div>

					<div className="grid grid-cols-2">
						<div className="flex flex-col">
							<span className="text-muted-foreground">Total:</span>
							<Skeleton className="h-3 w-22" />
						</div>

						<div className="flex flex-col">
							<span className="text-muted-foreground">Ativos:</span>
							<Skeleton className="h-3 w-22" />
						</div>
					</div>

					<div className="grid grid-cols-2">
						<div className="flex flex-col">
							<span className="text-muted-foreground">Max permitido:</span>
							<Skeleton className="h-3 w-22" />
						</div>
					</div>
				</div>
			</div>

			<Separator />

			<SheetFooter>
				<SheetClose asChild>
					<Button variant="outline" className="w-full">
						Fechar
					</Button>
				</SheetClose>
			</SheetFooter>
		</SheetContent>
	);
}
