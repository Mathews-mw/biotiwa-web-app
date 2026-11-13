import { ICountryCode } from '@/core/types/country-code';
import type { ICurrencyCode, IMarketCode, IProduct } from '@/features/commerce/types/commerce-entity-types';
import { IPayment } from '@/features/payment/types/payment.types';
import { IPromotionCodeType, IPromotionDiscountType } from '@/features/promotion/types/promotion.types';
import { IShippingProvider } from '@/features/shipping/types/shipping-types';

export type IOrderItemType = 'OFFER_ITEM' | 'PRODUCT' | 'ORDER_BUMP';

export type IOrderStatus =
	| 'PENDING_PAYMENT'
	| 'PAID'
	| 'PROCESSING'
	| 'SHIPPED'
	| 'DELIVERED'
	| 'CANCELED'
	| 'REFUNDED'
	| 'PAYMENT_FAILED'
	| 'EXPIRED';

export interface IOrder {
	id: string;
	user_id: string;
	cart_id?: string | null;
	market_code: IMarketCode;
	currency: ICurrencyCode;
	status: IOrderStatus;
	items_amount: number;
	order_bump_amount: number;
	subtotal_amount: number;
	discount_amount: number;
	tax_amount: number;
	shipping_amount: number;
	total_amount: number;
	expires_at?: Date | null;
	created_at: Date;
	updated_at?: Date | null;
}

export interface IOrderItem {
	id: string;
	order_d: string;
	product_d?: string | null;
	type: IOrderItemType;
	name: string;
	sku: string;
	quantity: number;
	unit_amount: number;
	total_amount: number;
	metadata?: Record<string, unknown> | null;
	created_at: Date;
}

export interface IOrderPromotion {
	order_id: string;
	source_promotion_code_id: string | null;
	code: string;
	type: IPromotionCodeType;
	discount_type: IPromotionDiscountType;
	discount_value: number;
	discount_amount: number;
	affiliate_id?: string | null;
	affiliate_promotion_code_id?: string | null;
	affiliate_commission_rate: number | null;
	created_at: Date;
	updated_at?: Date | null;
}

export interface IOrderCustomer {
	id: string;
	order_d: string;
	name: string;
	email: string;
	phone?: string | null;
	document?: string | null;
	birth_date?: string | null;
	created_at: Date;
	updated_at?: Date | null;
}

export interface IOrderShippingAddress {
	id: string;
	order_d: string;
	zip_code: string;
	street: string;
	number?: string | null;
	complement?: string | null;
	district?: string | null;
	city: string;
	state: string;
	country_code: ICountryCode;
	created_at: Date;
	updated_at?: Date | null;
}

export interface IOrderShippingRate {
	order_id: string;
	shipping_quote_id?: string | null;
	shipping_quote_rate_id?: string | null;
	provider: IShippingProvider;
	service_id: string;
	service_name: string;
	carrier_name?: string | null;
	amount: number;
	currency: ICurrencyCode;
	estimated_days?: number | null;
	created_at: Date;
	updated_at?: Date | null;
}

export interface IOrderItemDetails extends IOrderItem {
	product?: IProduct | null;
}

export interface IOrderDetails {
	order: IOrder & {
		order_customer?: IOrderCustomer | null;
		order_shipping_address?: IOrderShippingAddress | null;
		order_shipping_rate?: IOrderShippingRate;
		order_promotion?: IOrderPromotion | null;
		items: Array<IOrderItemDetails>;
	};
	payment?: IPayment | null;
}
