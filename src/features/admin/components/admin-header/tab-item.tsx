'use client';

import { motion } from 'motion/react';
import { twMerge } from 'tailwind-merge';

import { type LucideIcon } from 'lucide-react';

import * as Tabs from '@radix-ui/react-tabs';

interface ITabItemProps {
	value: string;
	title: string;
	icon: LucideIcon;
	isSelected?: boolean;
}

export function TabItem({ value, title, icon: Icon, isSelected = false }: ITabItemProps) {
	return (
		<Tabs.Trigger
			value={value}
			className={twMerge(
				'group hover:text-primary text-muted-foreground relative px-1 pb-4 text-sm font-medium outline-none',
				'data-[state=active]:text-primary data-[state=active]:font-semibold'
			)}
		>
			<div className="group-focus-visible:ring-ring/10 flex items-center gap-2 rounded whitespace-nowrap group-focus-visible:ring-2 group-focus-visible:ring-offset-4">
				<Icon className="size-4" />
				<span>{title}</span>
			</div>

			{isSelected && (
				<motion.div
					layoutId="activeTab"
					transition={{
						type: 'spring',
						stiffness: 450,
						damping: 35,
					}}
					className="bg-primary absolute right-0 -bottom-px left-0 h-0.5"
				/>
			)}
		</Tabs.Trigger>
	);
}
