import type { IOrderStatus } from '@/features/order/types/order.types';
import type { IPaymentStatus } from '@/features/payment/types/payment.types';
import type { ICurrencyCode } from '@/features/commerce/types/commerce-entity-types';
import type {
	IAffiliateCommissionStatus,
	IAffiliateDashboardFinancial,
	IAffiliateDetails,
	IAffiliateStatus,
	IAffiliateType,
} from '@/features/affiliate/types/affiliate.types';

export interface IAdminAffiliate {
	id: string;
	user_id: string;
	user_name: string | null;
	user_email: string;
	type: IAffiliateType;
	status: IAffiliateStatus;
	created_at: Date;
	updated_at: Date | null;
}

export interface IAdminAffiliateDetails {
	affiliate: IAffiliateDetails;
	metrics: {
		sales_count: number;
		financials: Array<IAffiliateDashboardFinancial>;
		promotion_codes: {
			total: number;
			active: number;
		};
	};
}

export interface IAdminAffiliateCommission {
	id: string;
	affiliate: {
		id: string;
		name: string | null;
		email: string;
	};
	order_id: string;
	promotion_code: string;
	commission_base_amount: number;
	commission_rate: number;
	commission_amount: number;
	currency: ICurrencyCode;
	status: IAffiliateCommissionStatus;
	available_at: Date | null;
	paid_at: Date | null;
	canceled_at: Date | null;
	created_at: Date;
	eligible_for_release: boolean;
}

export interface IReleasedCommission {
	id: string;
	affiliate_id: string;
	order_id: string;
	commission_amount: number;
	currency: ICurrencyCode;
	available_at: Date;
}

export interface IAdminOrder {
	id: string;
	status: IOrderStatus;
	customer: {
		id: string;
		name: string | null;
		email: string;
	} | null;
	payment_status: IPaymentStatus | null;
	total_amount: number;
	currency: ICurrencyCode;
	created_at: Date;
	updated_at?: Date | null;
}

export interface IAdminDashboardMoney {
	currency: ICurrencyCode;
	amount: number;
}

export interface IAdminDashboardRecentOrder {
	id: string;
	status: IOrderStatus;
	customer: {
		name: string | null;
		email: string;
	};
	payment_status: IPaymentStatus | null;
	total_amount: number;
	currency: ICurrencyCode;
	created_at: Date;
}
export interface IAdminDashboard {
	period: {
		from: string;
		to: string;
		days: number;
	};
	revenue: {
		values: IAdminDashboardMoney[];
		paid_payments: number;
	};
	orders: {
		created: number;
	};
	affiliates: {
		active: number;
		pending: number;
	};
	commissions: {
		pending: number;
		available: number;
		eligible: number;
		available_amount: IAdminDashboardMoney[];
	};
	recent_orders: IAdminDashboardRecentOrder[];
}
