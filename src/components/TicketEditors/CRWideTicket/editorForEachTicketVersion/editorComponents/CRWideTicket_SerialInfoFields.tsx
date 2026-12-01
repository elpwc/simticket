'use client';

import { useLocale } from '@/utils/hooks/useLocale';
import { TicketFormLabel } from '../../../../TicketEditorCompo/EditorShell';
import TitleContainer from '../../../../InfrastructureCompo/TitleContainer';
import { CRWideTicket_EditorProps } from './CRWideTicket_EditorProps';
import { CRWideTicket_TicketNoInput } from './CRWideTicket_TicketNoInput';
import { CRWideTicket_SerialCodeFields } from './CRWideTicket_SerialCodeFields';
import { CRWideTicket_PurchaseCertInputsAndRadios } from './CRWideTicket_PurchaseCertInputsAndRadios';
import { CRWideTicket_QrCodeFields } from './CRWideTicket_QrCodeFields';
import { CRWideTicket_MessageFields } from './CRWideTicket_MessageFields';

type CRWideTicket_SerialInfoFieldsProps = Pick<CRWideTicket_EditorProps, 'drawParameters' | 'setDrawParameters' | 'TMIS' | 'setTMIS' | 'machineNo' | 'setMachineNo' | 'purchaseDate' | 'setPurchaseDate'> & {
	showPurchaseCertExtended?: boolean;
	showMessage?: boolean;
};

export const CRWideTicket_SerialInfoFields = ({
	drawParameters,
	setDrawParameters,
	TMIS,
	setTMIS,
	machineNo,
	setMachineNo,
	purchaseDate,
	setPurchaseDate,
	showPurchaseCertExtended,
	showMessage,
}: CRWideTicket_SerialInfoFieldsProps) => {
	const { t } = useLocale();

	return (
		<TitleContainer title={t('editor.cr.jisuanjikepiao2010.ticketNoInfo.title')} className="flex flex-wrap">
			<TicketFormLabel label={t('editor.common.ticketNoInfo.ticketNo')}>
				<CRWideTicket_TicketNoInput drawParameters={drawParameters} setDrawParameters={setDrawParameters} />
			</TicketFormLabel>
			<CRWideTicket_SerialCodeFields
				drawParameters={drawParameters}
				setDrawParameters={setDrawParameters}
				TMIS={TMIS}
				setTMIS={setTMIS}
				machineNo={machineNo}
				setMachineNo={setMachineNo}
				purchaseDate={purchaseDate}
				setPurchaseDate={setPurchaseDate}
			/>

			{showPurchaseCertExtended && <CRWideTicket_PurchaseCertInputsAndRadios drawParameters={drawParameters} setDrawParameters={setDrawParameters} />}

			<CRWideTicket_QrCodeFields drawParameters={drawParameters} setDrawParameters={setDrawParameters} />
			{showMessage && <CRWideTicket_MessageFields drawParameters={drawParameters} setDrawParameters={setDrawParameters} />}
		</TitleContainer>
	);
};
