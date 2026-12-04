import { TableHead, TableHeader, TableRow } from '@/components/ui/table';

export function AdminOrdersTableHeader() {
	return (
		<TableHeader className="bg-muted">
			<TableRow>
				<TableHead></TableHead>
				<TableHead>Pedido</TableHead>
				<TableHead>Cliente</TableHead>
				<TableHead>Status</TableHead>
				<TableHead>Pagamento</TableHead>
				<TableHead>Total</TableHead>
				<TableHead>Criado em</TableHead>
				<TableHead>Modificado em</TableHead>
				<TableHead></TableHead>
			</TableRow>
		</TableHeader>
	);
}
