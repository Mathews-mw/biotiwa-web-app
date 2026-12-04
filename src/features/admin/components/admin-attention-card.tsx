import Link from 'next/link';

import type { LucideIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

import { ArrowRight } from 'lucide-react';

interface IProps {
	title: string;
	description: string;
	count: number;
	href: string;
	action: string;
	icon: LucideIcon;
}

export function AdminAttentionCard({ title, description, count, href, action, icon: Icon }: IProps) {
	return (
		<Card>
			<CardHeader>
				<div className="flex items-center gap-3">
					<div className="bg-muted flex size-10 items-center justify-center rounded-lg">
						<Icon className="size-5" />
					</div>

					<div>
						<CardTitle className="text-base">{title}</CardTitle>

						<p className="text-muted-foreground mt-1 text-sm">{description}</p>
					</div>
				</div>
			</CardHeader>

			<CardContent>
				<div className="flex items-end justify-between gap-4">
					<div>
						<p className="text-3xl font-semibold">{count}</p>

						<p className="text-muted-foreground mt-1 text-xs">
							{count === 0 ? 'Nenhuma ação necessária' : 'Aguardando ação'}
						</p>
					</div>

					<Button asChild variant="outline">
						<Link href={href}>
							{action}

							<ArrowRight className="size-4" />
						</Link>
					</Button>
				</div>
			</CardContent>
		</Card>
	);
}
