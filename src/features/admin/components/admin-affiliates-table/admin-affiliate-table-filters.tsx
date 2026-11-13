'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { useDebounce } from '@/hooks/use-debounce';

import { Button } from '@/components/ui/button';
import { SearchInput } from '@/components/search-input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

import { X } from 'lucide-react';

interface IProps {
	isFetching: boolean;
}

export function AdminAffiliateTableFilters({ isFetching }: IProps) {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	const pathname = usePathname();
	const { replace } = useRouter();

	const perPageParams = searchParams.get('perPage') ?? '10';
	const searchQueryParams = searchParams.get('search') ?? '';
	const statusParams = searchParams.get('status') ?? undefined;
	const typeParams = searchParams.get('type') ?? undefined;

	const [perPageValue, setPerPageValue] = useState(perPageParams);
	const [searchNameValue, setSearchNameValue] = useState(searchQueryParams);
	const [typeValue, setTypeValue] = useState<string | undefined>(typeParams);
	const [statusValue, setStatusValue] = useState<string | undefined>(statusParams);

	const debouncedSearch = useDebounce(searchNameValue);

	function handlePerPageFilter(perPage: string) {
		const nextPerPage = perPage === 'all' ? undefined : perPage;
		setPerPageValue(nextPerPage ?? '');

		if (nextPerPage) {
			params.set('perPage', nextPerPage);
		} else {
			params.delete('perPage');
		}

		replace(`${pathname}?${params.toString()}`);
	}

	function handleTypeFilter(type?: string) {
		const nextType = type === 'all' ? undefined : type;
		setTypeValue(nextType);

		if (nextType) {
			params.set('type', nextType);
		} else {
			params.delete('type');
		}

		replace(`${pathname}?${params.toString()}`);
	}

	function handleStatusFilter(status?: string) {
		const nextStatus = status === 'all' ? undefined : status;
		setStatusValue(nextStatus);

		if (nextStatus) {
			params.set('status', nextStatus);
		} else {
			params.delete('status');
		}

		replace(`${pathname}?${params.toString()}`);
	}

	function handleSearchByName(search: string) {
		if (search) {
			params.set('search', search);
		} else {
			params.delete('search');
		}

		replace(`${pathname}?${params.toString()}`);
	}

	function handleClearSearchByNameFilter() {
		setSearchNameValue('');
		params.delete('search');
		replace(`${pathname}?${params.toString()}`);
	}

	function clearAllFilters() {
		setSearchNameValue('');
		setTypeValue(undefined);
		setStatusValue(undefined);

		params.delete('search');
		params.delete('type');
		params.delete('status');

		replace(`${pathname}?${params.toString()}`);
	}

	useEffect(() => {
		handleSearchByName(debouncedSearch);
	}, [debouncedSearch]);

	useEffect(() => {
		if (perPageValue) {
			params.set('perPage', perPageValue);
		} else {
			params.delete('perPage');
		}

		if (typeValue) {
			params.set('type', typeValue);
		} else {
			params.delete('type');
		}

		if (statusValue) {
			params.set('status', statusValue);
		} else {
			params.delete('status');
		}

		replace(`${pathname}?${params.toString()}`);
	}, [perPageValue, typeValue, statusValue]);

	return (
		<div className="flex w-full justify-between">
			<div className="flex gap-2">
				<SearchInput
					placeholder="Buscar..."
					value={searchNameValue}
					isLoading={isFetching}
					onChangeValue={setSearchNameValue}
					onSearch={() => handleSearchByName(searchNameValue)}
					onClear={handleClearSearchByNameFilter}
					className="w-70"
				/>

				<Select value={typeValue ?? ''} onValueChange={handleTypeFilter} disabled={isFetching}>
					<SelectTrigger className="w-45">
						<SelectValue placeholder="Tipo" />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="all">Todos</SelectItem>
						<SelectItem value="PROMOTER">Promoter</SelectItem>
						<SelectItem value="RESELLER">Revendedor</SelectItem>
					</SelectContent>
				</Select>

				<Select value={statusValue ?? ''} onValueChange={handleStatusFilter} disabled={isFetching}>
					<SelectTrigger className="w-45">
						<SelectValue placeholder="Status" />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="all">Todos</SelectItem>
						<SelectItem value="ACTIVE">Ativos</SelectItem>
						<SelectItem value="PENDING">Pendente</SelectItem>
						<SelectItem value="REJECT">Rejeitado</SelectItem>
						<SelectItem value="SUSPENDED">Suspenso</SelectItem>
						<SelectItem value="INACTIVE">Inativo</SelectItem>
					</SelectContent>
				</Select>

				<Select value={perPageValue} onValueChange={handlePerPageFilter} disabled={isFetching}>
					<SelectTrigger className="w-45">
						<SelectValue placeholder="Registros" />
					</SelectTrigger>
					<SelectContent>
						{/* <SelectItem value="all">Todas as páginas</SelectItem> */}
						<SelectItem value="10">10</SelectItem>
						<SelectItem value="15">15</SelectItem>
						<SelectItem value="20">20</SelectItem>
						<SelectItem value="25">25</SelectItem>
						<SelectItem value="30">30</SelectItem>
						<SelectItem value="40">40</SelectItem>
						<SelectItem value="50">50</SelectItem>
						<SelectItem value="100">100</SelectItem>
					</SelectContent>
				</Select>
			</div>

			<div className="ml-4">
				<Button variant="secondary" onClick={() => clearAllFilters()}>
					<X /> Clear all
				</Button>
			</div>
		</div>
	);
}
