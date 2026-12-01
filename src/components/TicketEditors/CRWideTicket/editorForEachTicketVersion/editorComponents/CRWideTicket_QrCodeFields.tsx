'use client';

import { useLocale } from '@/utils/hooks/useLocale';
import { TicketFormLabel } from '../../../../TicketEditorCompo/EditorShell';
import Toggle from '../../../../InfrastructureCompo/Toggle';
import { CRWideTicket_EditorProps } from './CRWideTicket_EditorProps';

type CRWideTicket_QrCodeFieldsProps = Pick<CRWideTicket_EditorProps, 'drawParameters' | 'setDrawParameters'>;

export const CRWideTicket_QrCodeFields = ({ drawParameters, setDrawParameters }: CRWideTicket_QrCodeFieldsProps) => {
	const { t } = useLocale();

	return (
		<TicketFormLabel
			label={
				<>
					<span>{t('editor.cr.jisuanjikepiao2010.ticketNoInfo.qrCodeText')}</span>
					<Toggle
						value={drawParameters.doShowQRCode}
						onChange={(value) => {
							setDrawParameters((prev) => ({
								...prev,
								doShowQRCode: value,
							}));
						}}
					/>
				</>
			}
		>
			<textarea
				className="w-full h-[100px]"
				value={drawParameters.qrCodeText}
				onChange={(e) =>
					setDrawParameters((prev) => ({
						...prev,
						qrCodeText: e.target.value,
					}))
				}
			/>
		</TicketFormLabel>
	);
};
