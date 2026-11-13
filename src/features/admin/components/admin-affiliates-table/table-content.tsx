import type { IAdminAffiliate } from '../../types/admin.types';

import { TableBody } from '@/components/ui/table';
import { AdminAffiliateTableRow } from './table-row';

interface IProps {
	adminAffiliates: IAdminAffiliate[];
	onOpenDetailsDialog: () => void;
	onOpenApproveDialog: () => void;
	onOpenRejectDialog: () => void;
	onSelectItem: (item: IAdminAffiliate) => void;
}

export function AdminAffiliatesTableContent({
	adminAffiliates,
	onOpenDetailsDialog,
	onOpenApproveDialog,
	onOpenRejectDialog,
	onSelectItem,
}: IProps) {
	return (
		<TableBody>
			{adminAffiliates.map((adminAffiliate) => {
				return (
					<AdminAffiliateTableRow
						key={adminAffiliate.id}
						adminAffiliate={adminAffiliate}
						onOpenDetailsDialog={onOpenDetailsDialog}
						onOpenApproveDialog={onOpenApproveDialog}
						onOpenRejectDialog={onOpenRejectDialog}
						onSelectItem={onSelectItem}
					/>
				);
			})}
		</TableBody>
	);
}
