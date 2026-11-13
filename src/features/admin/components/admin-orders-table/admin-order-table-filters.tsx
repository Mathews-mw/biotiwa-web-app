'use client';

import dayjs from 'dayjs';
import { ptBR } from 'date-fns/locale';
import { useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { useDebounce } from '@/hooks/use-debounce';

import { DateRange } from 'react-day-picker';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { SearchInput } from '@/components/search-input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

import { CalendarIcon, X } from 'lucide-react';

interface IProps {
	isFetching: boolean;
}

export function AdminOrderTableFilters({ isFetching }: IProps) {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	const pathname = usePathname();
	const { replace } = useRouter();

	const perPageParams = searchParams.get('perPage') ?? '10';
	const searchQueryParams = searchParams.get('search') ?? '';
	const paymentStatusParams = searchParams.get('paymentStatus') ?? undefined;
	const dateFromParams = searchParams.get('dateFrom') ?? undefined;
	const dateToParams = searchParams.get('dateTo') ?? undefined;

	const [perPageValue, setPerPageValue] = useState(perPageParams);
	const [searchNameValue, setSearchNameValue] = useState(searchQueryParams);
	const [paymentStatusValue, setPaymentStatusValue] = useState<string | undefined>(paymentStatusParams);
	const [date, setDate] = useState<DateRange | undefined>(
		dateFromParams && dateToParams ? { from: new Date(dateFromParams), to: new Date(dateToParams) } : undefined
	);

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

	function handlePaymentStatusFilter(status?: string) {
		const nextPaymentStatus = status === 'all' ? undefined : status;
		setPaymentStatusValue(nextPaymentStatus);

		if (nextPaymentStatus) {
			params.set('paymentStatus', nextPaymentStatus);
		} else {
			params.delete('paymentStatus');
		}

		replace(`${pathname}?${params.toString()}`);
	}

	function handleDateRangeFilter(dateRange: DateRange | undefined) {
		setDate(dateRange);

		if (dateRange?.from) {
			params.set('dateFrom', dayjs(dateRange.from).format('YYYY-MM-DD'));
		} else {
			params.delete('dateFrom');
		}

		if (dateRange?.to) {
			params.set('dateTo', dayjs(dateRange.to).format('YYYY-MM-DD'));
		} else {
			params.delete('dateTo');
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
		setPaymentStatusValue(undefined);
		setDate(undefined);

		params.delete('search');
		params.delete('paymentStatus');
		params.delete('dateFrom');
		params.delete('dateTo');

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

		if (paymentStatusValue) {
			params.set('paymentStatus', paymentStatusValue);
		} else {
			params.delete('paymentStatus');
		}

		if (date?.from) {
			params.set('dateFrom', dayjs(date.from).format('YYYY-MM-DD'));
		} else {
			params.delete('dateFrom');
		}

		if (date?.to) {
			params.set('dateTo', dayjs(date.to).format('YYYY-MM-DD'));
		} else {
			params.delete('dateTo');
		}
		replace(`${pathname}?${params.toString()}`);
	}, [perPageValue, paymentStatusValue]);

	return (
		<div className="flex w-full justify-between">
			<div className="flex gap-2">
				<SearchInput
					placeholder="Buscar por ID ou E-mail do cliente"
					value={searchNameValue}
					isLoading={isFetching}
					onChangeValue={setSearchNameValue}
					onSearch={() => handleSearchByName(searchNameValue)}
					onClear={handleClearSearchByNameFilter}
					className="w-70"
				/>

				<Select value={paymentStatusValue ?? ''} onValueChange={handlePaymentStatusFilter} disabled={isFetching}>
					<SelectTrigger className="w-45">
						<SelectValue placeholder="Status pagamento" />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="all">Todos</SelectItem>
						<SelectItem value="PENDING">Pendente</SelectItem>
						<SelectItem value="PAID">Pago</SelectItem>
						<SelectItem value="FAILED">Falhou</SelectItem>
						<SelectItem value="CANCELED">Cancelado</SelectItem>
						<SelectItem value="EXPIRED">Expirado</SelectItem>
						<SelectItem value="REFUNDED">Reembolso</SelectItem>
					</SelectContent>
				</Select>

				<div>
					<Popover>
						<PopoverTrigger asChild>
							<Button variant="outline" id="date-picker-range" className="justify-start px-2.5 font-normal">
								<CalendarIcon className="text-muted-foreground" />

								{date?.from ? (
									date.to ? (
										<>
											{dayjs(date.from).format('L')} - {dayjs(date.to).format('L')}
										</>
									) : (
										dayjs(date.from).format('L')
									)
								) : (
									<span className="text-muted-foreground">Selecione um intervalo de data</span>
								)}
							</Button>
						</PopoverTrigger>
						<PopoverContent className="w-auto p-0" align="start">
							<Calendar
								mode="range"
								locale={ptBR}
								defaultMonth={date?.from}
								selected={date}
								onSelect={handleDateRangeFilter}
								numberOfMonths={2}
							/>
						</PopoverContent>
					</Popover>
				</div>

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
