'use client';

import { useLocale } from '@/utils/hooks/useLocale';
import { TicketFormLabel } from '../../../../TicketEditorCompo/EditorShell';
import TitleContainer from '../../../../InfrastructureCompo/TitleContainer';
import { EditorProps } from './EditorProps';
import { TicketNoInput } from './TicketNoInput';
import { SerialCodeFields } from './SerialCodeFields';
import { PurchaseCertInputsAndRadios } from './PurchaseCertInputsAndRadios';
import { QrCodeFields } from './QrCodeFields';
import { MessageFields } from './MessageFields';

type SerialInfoFieldsProps = Pick<EditorProps, 'drawParameters' | 'setDrawParameters' | 'TMIS' | 'setTMIS' | 'machineNo' | 'setMachineNo' | 'purchaseDate' | 'setPurchaseDate'> & {
	showPurchaseCertExtended?: boolean;
	showMessage?: boolean;
};

export const SerialInfoFields = ({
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
}: SerialInfoFieldsProps) => {
	const { t } = useLocale();

	return (
		<TitleContainer title={t('editor.cr.jisuanjikepiao2010.ticketNoInfo.title')} className="flex flex-wrap">
			<TicketFormLabel label={t('editor.common.ticketNoInfo.ticketNo')}>
				<TicketNoInput drawParameters={drawParameters} setDrawParameters={setDrawParameters} />
			</TicketFormLabel>
			<SerialCodeFields
				drawParameters={drawParameters}
				setDrawParameters={setDrawParameters}
				TMIS={TMIS}
				setTMIS={setTMIS}
				machineNo={machineNo}
				setMachineNo={setMachineNo}
				purchaseDate={purchaseDate}
				setPurchaseDate={setPurchaseDate}
			/>

			{showPurchaseCertExtended && <PurchaseCertInputsAndRadios drawParameters={drawParameters} setDrawParameters={setDrawParameters} />}

			<QrCodeFields drawParameters={drawParameters} setDrawParameters={setDrawParameters} />
			{showMessage && <MessageFields drawParameters={drawParameters} setDrawParameters={setDrawParameters} />}
		</TitleContainer>
	);
};
