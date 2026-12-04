export function DetailItem({ label, value }: { label: string; value: React.ReactNode }) {
	return (
		<div>
			<p className="text-muted-foreground text-xs">{label}</p>

			<div className="mt-1 text-sm">{value}</div>
		</div>
	);
}
