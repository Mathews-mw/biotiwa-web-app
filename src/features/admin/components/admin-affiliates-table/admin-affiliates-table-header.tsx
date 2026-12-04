import { TableHead, TableHeader, TableRow } from '@/components/ui/table';

export function AdminAffiliateTableHeader() {
	return (
		<TableHeader className="bg-muted">
			<TableRow>
				<TableHead className="w-8"></TableHead>
				<TableHead>Nome</TableHead>
				<TableHead>E-mail</TableHead>
				<TableHead>Tipo</TableHead>
				<TableHead>Status</TableHead>
				<TableHead>Registrado Em</TableHead>
				<TableHead>Modificado em</TableHead>
				<TableHead className="w-16"></TableHead>
			</TableRow>
		</TableHeader>
	);
}
