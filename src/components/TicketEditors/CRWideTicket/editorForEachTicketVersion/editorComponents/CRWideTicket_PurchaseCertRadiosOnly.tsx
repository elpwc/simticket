'use client';

import { useLocale } from '@/utils/hooks/useLocale';
import { TicketFormLabel } from '../../../../TicketEditorCompo/EditorShell';
import PrettyInputRadioGroup from '../../../../InfrastructureCompo/PrettyInputRadioGroup/PrettyInputRadioGroup';
import { purchaseCertTypeList, purchasePassportNationList } from '../../value';
import { CRWideTicket_EditorProps } from './CRWideTicket_EditorProps';

type CRWideTicket_PurchaseCertRadiosOnlyProps = Pick<CRWideTicket_EditorProps, 'drawParameters' | 'setDrawParameters'>;

export const CRWideTicket_PurchaseCertRadiosOnly = ({ drawParameters, setDrawParameters }: CRWideTicket_PurchaseCertRadiosOnlyProps) => {
	const { t } = useLocale();

	return (
		<TicketFormLabel
			label={
				<div>
					<span>{t('editor.cr.jisuanjikepiao2010.ticketNoInfo.ticketPurchaseInfo')}</span>
					<p className="text-[12px] text-[#696969] dark:text-neutral-100">※{t('editor.cr.jisuanjikepiao2010.purchaseInfo.purchaseCertTypeDesc')}</p>
				</div>
			}
		>
			<div>
				<label className="">
					{t('editor.cr.jisuanjikepiao2010.purchaseInfo.purchaseCertType')}
					<PrettyInputRadioGroup
						list={purchaseCertTypeList.map((item) => ({
							value: item.value,
							title: item.title + item.value,
						}))}
						value={drawParameters.purchaseCertType}
						onChange={(value: string) => {
							setDrawParameters((prev) => ({
								...prev,
								purchaseCertType: value,
							}));
						}}
						placeholder={t('SaveImageModal.customizeSizeTab.buttonTitle')}
						className="ml-2"
					/>
				</label>
				<label className="">
					{t('editor.cr.jisuanjikepiao2010.purchaseInfo.purchasePassportCode')}
					<PrettyInputRadioGroup
						list={purchasePassportNationList}
						value={drawParameters.purchasePassportCode}
						onChange={(value: string) => {
							setDrawParameters((prev) => ({
								...prev,
								purchasePassportCode: value,
							}));
						}}
						placeholder={t('SaveImageModal.customizeSizeTab.buttonTitle')}
						className="ml-2"
					/>
				</label>
			</div>
		</TicketFormLabel>
	);
};
