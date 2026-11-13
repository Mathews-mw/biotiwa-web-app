import type { IAdminAffiliate } from '../../types/admin.types';

import { dateFormatter } from '@/utils/date-formatter';

import { Button } from '@/components/ui/button';
import { TableCell, TableRow } from '@/components/ui/table';
import { AffiliateTypeBadge } from '@/features/affiliate/components/affiliate-type-badge';
import { AffiliateStatusBadge } from '@/features/affiliate/components/affiliate-status-badge';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import { EllipsisVertical } from 'lucide-react';

interface IProps {
	adminAffiliate: IAdminAffiliate;
	onOpenApproveDialog: () => void;
	onOpenRejectDialog: () => void;
	onOpenDetailsDialog: () => void;
	onSelectItem: (item: IAdminAffiliate) => void;
}

export function AdminAffiliateTableRow({
	adminAffiliate,
	onOpenApproveDialog,
	onOpenRejectDialog,
	onOpenDetailsDialog,
	onSelectItem,
}: IProps) {
	const createdAtFormatter = dateFormatter({
		date: adminAffiliate.created_at,
		includeLabel: true,
	});

	const updatedAtFormatter = adminAffiliate.updated_at
		? dateFormatter({ date: adminAffiliate.updated_at, includeLabel: true })
		: null;

	function handleOpenApproveDialog() {
		onSelectItem(adminAffiliate);
		onOpenApproveDialog();
	}

	function handleOpenRejectDialog() {
		onSelectItem(adminAffiliate);
		onOpenRejectDialog();
	}

	function handleOpenDetailsDialog() {
		onSelectItem(adminAffiliate);
		onOpenDetailsDialog();
	}

	return (
		<TableRow>
			<TableCell></TableCell>
			<TableCell>{adminAffiliate.user_name}</TableCell>
			<TableCell>{adminAffiliate.user_email}</TableCell>
			<TableCell>
				<AffiliateTypeBadge type={adminAffiliate.type} />
			</TableCell>
			<TableCell>
				<AffiliateStatusBadge status={adminAffiliate.status} variant={adminAffiliate.status} />
			</TableCell>
			<TableCell>
				<time title={createdAtFormatter.label ?? ''}>{createdAtFormatter.date}</time>
			</TableCell>
			<TableCell>
				<time title={(updatedAtFormatter && updatedAtFormatter.label) ?? ''}>
					{updatedAtFormatter ? updatedAtFormatter.date : ''}
				</time>
			</TableCell>
			<TableCell>
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button size="icon" variant="ghost">
							<EllipsisVertical />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent>
						<DropdownMenuItem onClick={handleOpenDetailsDialog}>Detalhes</DropdownMenuItem>
						<DropdownMenuItem disabled>Editar</DropdownMenuItem>
						<DropdownMenuItem onClick={handleOpenApproveDialog} disabled={adminAffiliate.status !== 'PENDING'}>
							Aprovar pedido
						</DropdownMenuItem>
						<DropdownMenuItem
							variant="destructive"
							onClick={handleOpenRejectDialog}
							disabled={adminAffiliate.status !== 'PENDING'}
						>
							Rejeitar pedido
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</TableCell>
		</TableRow>
	);
}
