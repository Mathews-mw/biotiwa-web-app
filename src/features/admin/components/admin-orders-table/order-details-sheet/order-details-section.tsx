export function OrderDetailsSection({ title, children }: { title: string; children: React.ReactNode }) {
	return (
		<section className="space-y-3">
			<div>
				<h3 className="text-sm font-semibold">{title}</h3>
			</div>

			<div className="bg-card rounded-xl border p-4">{children}</div>
		</section>
	);
}
