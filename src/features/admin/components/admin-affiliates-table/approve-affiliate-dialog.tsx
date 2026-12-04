import type { IAdminAffiliate } from '../../types/admin.types';

import { Button } from '@/components/ui/button';
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog';

import { Loader2 } from 'lucide-react';

interface IProps {
	affiliate: IAdminAffiliate | null;
	isLoading: boolean;
	isOpen: boolean;
	onOpen: (open: boolean) => void;
	onAprove(): Promise<void>;
	onDismissAffiliateSelection: () => void;
}

export function ApproveAffiliateDialog({
	affiliate,
	isLoading,
	isOpen,
	onOpen,
	onAprove,
	onDismissAffiliateSelection,
}: IProps) {
	async function handleCloseOnApprove() {
		await onAprove();
		onHandleOpen(false);
	}

	function onHandleOpen(open: boolean) {
		onOpen(open);

		if (!open) {
			onDismissAffiliateSelection();
		}
	}

	return (
		<Dialog open={isOpen} onOpenChange={onHandleOpen}>
			<DialogContent className="sm:max-w-sm">
				<DialogHeader>
					<DialogTitle>Aprovar afiliado</DialogTitle>
					<DialogDescription>
						Você tem certeza que deseja <strong>aprovar</strong> o pedido de afiliação de {affiliate?.user_name}?
					</DialogDescription>
				</DialogHeader>

				<DialogFooter>
					<DialogClose asChild>
						<Button variant="outline" disabled={isLoading}>
							Cancelar
						</Button>
					</DialogClose>

					<Button onClick={handleCloseOnApprove} disabled={isLoading}>
						{isLoading && <Loader2 className="animate-spin" />}
						{isLoading ? 'Aprovando...' : 'Aprovar'}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
