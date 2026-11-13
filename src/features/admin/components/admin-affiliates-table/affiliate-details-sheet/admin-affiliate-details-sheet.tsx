import type { IAdminAffiliate } from '../../../types/admin.types';

import { dateFormatter } from '@/utils/date-formatter';
import { priceFormatter } from '@/utils/price-formatter';
import { getUserInitials } from '@/features/account/lib/get-user-initials';
import { useAdminAffiliateDetailsDetailsQuery } from '../../../hooks/use-admin-queries';

import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { CopyButton } from '@/components/copy-button';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { SkeletonContentSheet } from './skeleton-content-sheet';
import { AffiliateTypeBadge } from '@/features/affiliate/components/affiliate-type-badge';
import { AffiliateStatusBadge } from '@/features/affiliate/components/affiliate-status-badge';
import { Sheet, SheetClose, SheetContent, SheetFooter, SheetHeader } from '@/components/ui/sheet';

import { BadgeDollarSign, BanknoteX, IdCard, Tags } from 'lucide-react';

interface IProps {
	affiliate: IAdminAffiliate | null;
	isOpen: boolean;
	onOpen: (open: boolean) => void;
	onDismissAffiliateSelection: () => void;
}

export function AdminAffiliateDetailsSheet({ affiliate, isOpen, onOpen, onDismissAffiliateSelection }: IProps) {
	const adminAffiliateDetailsQuery = useAdminAffiliateDetailsDetailsQuery({
		affiliateId: affiliate?.id ?? '',
		enabled: Boolean(affiliate?.id) && isOpen,
	});

	const affiliateDetails = adminAffiliateDetailsQuery.data;

	function onHandleOpen(open: boolean) {
		onOpen(open);

		if (!open) {
			onDismissAffiliateSelection();
		}
	}

	return (
		<Sheet open={isOpen} onOpenChange={onHandleOpen}>
			{affiliateDetails && !adminAffiliateDetailsQuery.isLoading ? (
				<SheetContent showCloseButton={false}>
					<SheetHeader>
						<div className="flex w-full justify-between">
							<div className="flex items-center gap-4">
								<Avatar className="size-8">
									<AvatarFallback className="bg-brand-gold text-xs font-semibold text-[#16091f]">
										{getUserInitials(affiliateDetails.affiliate.user.name)}
									</AvatarFallback>
								</Avatar>

								<div>
									<span className="hidden truncate pr-2 sm:block">{affiliateDetails.affiliate.user.name}</span>
									<span className="hidden truncate pr-2 text-xs sm:block">{affiliateDetails.affiliate.user.email}</span>
								</div>
							</div>

							<div className="flex flex-col gap-2">
								<AffiliateStatusBadge
									status={affiliateDetails.affiliate.status}
									variant={affiliateDetails.affiliate.status}
								/>
								<AffiliateTypeBadge type={affiliateDetails.affiliate.type} />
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
									<span>{affiliateDetails.affiliate.id}</span>
									<CopyButton value={affiliateDetails.affiliate.id} iconOnly />
								</div>
							</div>

							<div className="flex flex-col">
								<span className="text-muted-foreground">E-mail:</span>
								<div className="flex w-full items-center justify-between">
									<span>{affiliateDetails.affiliate.user.email}</span>
									<CopyButton value={affiliateDetails.affiliate.user.email} iconOnly />
								</div>
							</div>

							<div className="flex flex-col">
								<span className="text-muted-foreground">Afiliado em:</span>
								<time>
									{
										dateFormatter({
											date: affiliateDetails.affiliate.created_at,
											locale: 'pt-BR',
											abbreviation: 'medium',
										}).date
									}
								</time>
							</div>
						</div>

						<Separator />

						<div className="flex flex-col gap-4">
							<div className="flex items-center gap-2">
								<BadgeDollarSign />
								<Label>Vendas</Label>
							</div>

							{affiliateDetails.metrics.financials.length === 0 ? (
								<div className="flex w-full flex-col items-center">
									<BanknoteX className="text-muted-foreground mb-2 h-6 w-6" />
									<span className="text-muted-foreground">Nenhum dado financeiro encontrado</span>
								</div>
							) : (
								<>
									{affiliateDetails.metrics.financials.map((financial) => {
										return (
											<section key={financial.currency} className="space-y-4">
												<span className="font-semibold">Resumo em {financial.currency}</span>

												<div className="grid grid-cols-2">
													<div className="flex flex-col">
														<span className="text-muted-foreground">Vendas:</span>
														<span>{financial.sales_count}</span>
													</div>

													<div className="flex flex-col">
														<span className="text-muted-foreground">Total vendido:</span>
														<span>
															{priceFormatter({
																value: financial.sales_amount / 100,
																currency: financial.currency,
																locale: 'pt-BR',
															})}
														</span>
													</div>
												</div>

												<div className="grid grid-cols-2">
													<div className="flex flex-col">
														<span className="text-muted-foreground">Comissão acumulada:</span>
														<span>
															{priceFormatter({
																value: financial.commission_amount / 100,
																currency: financial.currency,
																locale: 'pt-BR',
															})}
														</span>
													</div>

													<div className="flex flex-col">
														<span className="text-muted-foreground">Disponível:</span>
														<span>
															{priceFormatter({
																value: financial.available_amount / 100,
																currency: financial.currency,
																locale: 'pt-BR',
															})}
														</span>
													</div>
												</div>

												<div className="grid grid-cols-2">
													<div className="flex flex-col">
														<span className="text-muted-foreground">Pendente:</span>
														<span>
															{priceFormatter({
																value: financial.pending_amount / 100,
																currency: financial.currency,
																locale: 'pt-BR',
															})}
														</span>
													</div>

													<div className="flex flex-col">
														<span className="text-muted-foreground">Já pago:</span>
														<span>
															{priceFormatter({
																value: financial.paid_amount / 100,
																currency: financial.currency,
																locale: 'pt-BR',
															})}
														</span>
													</div>
												</div>
											</section>
										);
									})}
								</>
							)}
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
									<time>{affiliateDetails.metrics.promotion_codes.total}</time>
								</div>

								<div className="flex flex-col">
									<span className="text-muted-foreground">Ativos:</span>
									<time>{affiliateDetails.metrics.promotion_codes.active}</time>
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
			) : (
				<SkeletonContentSheet />
			)}
		</Sheet>
	);
}
