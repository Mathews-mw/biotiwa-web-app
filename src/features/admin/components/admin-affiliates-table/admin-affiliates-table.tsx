import type { IAdminAffiliate } from '../../types/admin.types';

import { Table } from '@/components/ui/table';
import { TableContainer } from '@/components/table-container';
import { AdminAffiliatesTableContent } from './table-content';
import { AdminAffiliateTableHeader } from './admin-affiliates-table-header';
import { AdminAffiliatesTableContentSkeleton } from './table-content-skeleton';

interface IProps {
	isLoading: boolean;
	adminAffiliates: IAdminAffiliate[];
	onOpenDetailsDialog: () => void;
	onOpenApproveDialog: () => void;
	onOpenRejectDialog: () => void;
	onSelectItem: (item: IAdminAffiliate) => void;
}

export function AdminAffiliatesTable({
	isLoading,
	adminAffiliates,
	onOpenDetailsDialog,
	onOpenApproveDialog,
	onOpenRejectDialog,
	onSelectItem,
}: IProps) {
	return (
		<TableContainer>
			<Table>
				<AdminAffiliateTableHeader />

				{isLoading ? (
					<AdminAffiliatesTableContentSkeleton />
				) : (
					<AdminAffiliatesTableContent
						adminAffiliates={adminAffiliates}
						onOpenDetailsDialog={onOpenDetailsDialog}
						onOpenApproveDialog={onOpenApproveDialog}
						onOpenRejectDialog={onOpenRejectDialog}
						onSelectItem={onSelectItem}
					/>
				)}
			</Table>
		</TableContainer>
	);
}
