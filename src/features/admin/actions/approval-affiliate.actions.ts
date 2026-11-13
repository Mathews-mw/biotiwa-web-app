'use server';

import type { IActionResponse } from '@/core/actions/action-response-type';

import errorCatalog from '@/core/constants/error-catalog';
import { getCookieHeader } from '@/lib/http/get-cookie-header';
import { ApiExceptionsError } from '@/lib/http/api-exceptions-error';
import { approvalAffiliateRequest } from '../http-requests/approval-affiliate.request';

export type IApprovalAffiliateDecision = 'APPROVE' | 'REJECT';

export async function approvalAffiliateAction({
	affiliateId,
	decision,
}: {
	affiliateId: string;
	decision: IApprovalAffiliateDecision;
}): Promise<IActionResponse> {
	try {
		const serverCookies = await getCookieHeader();

		await approvalAffiliateRequest(
			{
				affiliateId,
				decision,
			},
			{
				headers: {
					cookie: serverCookies,
				},
			}
		);

		const approvalStatusFormatted = decision === 'APPROVE' ? 'aprovado' : 'rejeitado';

		return {
			success: true,
			message: `Afiliado ${approvalStatusFormatted} com sucesso`,
			data: null,
			errorCode: null,
			fieldErrors: null,
		};
	} catch (error) {
		if (error instanceof ApiExceptionsError) {
			let errorMsg = '';

			switch (error.code) {
				case errorCatalog[400].AFFILIATE_REGISTRATION_ALREADY_REVIEWED:
					errorMsg = 'A aprovação do afiliado já foi realizada';
				case errorCatalog[403].INSUFFICIENT_PERMISSION_ERROR:
					errorMsg = 'Você não tem as devidas permissões para realizar essa ação';
				case errorCatalog[404].AFFILIATE_NOT_FOUND:
					errorMsg = 'Afiliado não encontrado';
				default:
					errorMsg = error.message;
			}

			return {
				success: false,
				message: errorMsg,
				data: null,
				errorCode: error.code,
				fieldErrors: null,
			};
		}

		return {
			success: false,
			message: 'Erro inesperado. Por favor, tente novamente mais tarde',
			data: null,
			errorCode: null,
			fieldErrors: null,
		};
	}
}
