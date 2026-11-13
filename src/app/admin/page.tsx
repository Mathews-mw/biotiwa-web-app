import Link from 'next/link';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

import { BadgeDollarSign, ShoppingBag, Users } from 'lucide-react';

const adminSections = [
	{
		title: 'Afiliados',
		description: 'Revise solicitações e acompanhe os afiliados da plataforma.',
		href: '/admin/affiliates',
		icon: Users,
	},
	{
		title: 'Comissões',
		description: 'Acompanhe e libere comissões de afiliados.',
		href: '/admin/commissions',
		icon: BadgeDollarSign,
	},
	{
		title: 'Pedidos',
		description: 'Consulte os pedidos realizados na loja.',
		href: '/admin/orders',
		icon: ShoppingBag,
	},
];

export default function AdminPage() {
	return (
		<div className="space-y-8">
			<div>
				<h1 className="text-2xl font-semibold">Administração</h1>

				<p className="text-muted-foreground mt-1">Gerencie as principais operações da plataforma.</p>
			</div>

			<div className="grid gap-4 md:grid-cols-3">
				{adminSections.map((section) => {
					const Icon = section.icon;

					return (
						<Link key={section.href} href={section.href}>
							<Card className="hover:bg-muted/50 h-full transition-colors">
								<CardHeader>
									<Icon className="size-6" />

									<CardTitle>{section.title}</CardTitle>
								</CardHeader>

								<CardContent>
									<p className="text-muted-foreground text-sm">{section.description}</p>
								</CardContent>
							</Card>
						</Link>
					);
				})}
			</div>
		</div>
	);
}
