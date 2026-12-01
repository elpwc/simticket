'use client';

import { useLocale } from '@/utils/hooks/useLocale';
import { TicketFormLabel } from '../../../../TicketEditorCompo/EditorShell';
import TitleContainer from '../../../../InfrastructureCompo/TitleContainer';
import { CRWideTicket_EditorProps } from './CRWideTicket_EditorProps';
import { CRWideTicket_PriceFields } from './CRWideTicket_PriceFields';
import { CRWideTicket_RightUpContentFields } from './CRWideTicket_RightUpContentFields';
import { CRWideTicket_PurchaseCertRadiosOnly } from './CRWideTicket_PurchaseCertRadiosOnly';
import { CRWideTicket_PassengerFields } from './CRWideTicket_PassengerFields';
import { CRWideTicket_PurchaseMethodFields } from './CRWideTicket_PurchaseMethodFields';
import { CRWideTicket_InfoFields } from './CRWideTicket_InfoFields';

type CRWideTicket_PurchaseInfoFieldsProps = Pick<CRWideTicket_EditorProps, 'drawParameters' | 'setDrawParameters'> & {
	showPriceType?: boolean;
	showRightUpContent?: boolean;
	showSoldPlaceDown?: boolean;
};

export const CRWideTicket_PurchaseInfoFields = ({ drawParameters, setDrawParameters, showPriceType, showRightUpContent, showSoldPlaceDown }: CRWideTicket_PurchaseInfoFieldsProps) => {
	const { t } = useLocale();

	return (
		<TitleContainer title={t('editor.common.purchaseInfo.title')} className="flex flex-wrap">
			<CRWideTicket_PriceFields drawParameters={drawParameters} setDrawParameters={setDrawParameters} showPriceType={showPriceType} />
			<TicketFormLabel label={t('editor.common.purchaseInfo.soldPlace')}>
				<input
					className=""
					value={drawParameters.soldplace}
					onChange={(e) =>
						setDrawParameters((prev) => ({
							...prev,
							soldplace: e.target.value,
						}))
					}
				/>
			</TicketFormLabel>
			{showRightUpContent && <CRWideTicket_RightUpContentFields drawParameters={drawParameters} setDrawParameters={setDrawParameters} showSoldPlaceDown={showSoldPlaceDown} />}
			<CRWideTicket_PurchaseCertRadiosOnly drawParameters={drawParameters} setDrawParameters={setDrawParameters} />

			<CRWideTicket_PassengerFields drawParameters={drawParameters} setDrawParameters={setDrawParameters} />
			<CRWideTicket_PurchaseMethodFields drawParameters={drawParameters} setDrawParameters={setDrawParameters} />
			<CRWideTicket_InfoFields drawParameters={drawParameters} setDrawParameters={setDrawParameters} />
		</TitleContainer>
	);
};
