'use client';

import { useLocale } from '@/utils/hooks/useLocale';
import { TicketFormLabel } from '../../../../TicketEditorCompo/EditorShell';
import Toggle from '../../../../InfrastructureCompo/Toggle';
import { EditorProps } from './EditorProps';

type QrCodeFieldsProps = Pick<EditorProps, 'drawParameters' | 'setDrawParameters'>;

export const QrCodeFields = ({ drawParameters, setDrawParameters }: QrCodeFieldsProps) => {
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
