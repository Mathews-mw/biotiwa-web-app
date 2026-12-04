export function OrderInfoCard({ label, value }: { label: string; value: React.ReactNode }) {
	return (
		<div className="rounded-lg border p-3">
			<p className="text-muted-foreground text-xs">{label}</p>

			<div className="mt-1 text-sm font-medium">{value}</div>
		</div>
	);
}
