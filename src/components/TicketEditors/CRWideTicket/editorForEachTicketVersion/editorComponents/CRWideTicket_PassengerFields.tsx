'use client';

import { useLocale } from '@/utils/hooks/useLocale';
import { TicketFormLabel } from '../../../../TicketEditorCompo/EditorShell';
import Toggle from '../../../../InfrastructureCompo/Toggle';
import { CRWideTicket_EditorProps } from './CRWideTicket_EditorProps';

type CRWideTicket_PassengerFieldsProps = Pick<CRWideTicket_EditorProps, 'drawParameters' | 'setDrawParameters'>;

export const CRWideTicket_PassengerFields = ({ drawParameters, setDrawParameters }: CRWideTicket_PassengerFieldsProps) => {
	const { t } = useLocale();

	return (
		<>
			<TicketFormLabel label={t('editor.cr.jisuanjikepiao2010.purchaseInfo.passengerIdNumber')}>
				<input
					value={drawParameters.idNumber}
					onChange={(e) =>
						setDrawParameters((prev) => ({
							...prev,
							idNumber: e.target.value,
						}))
					}
				/>
			</TicketFormLabel>
			<TicketFormLabel label={t('editor.cr.jisuanjikepiao2010.purchaseInfo.passengerName')}>
				<div>
					<input
						value={drawParameters.passenger}
						onChange={(e) =>
							setDrawParameters((prev) => ({
								...prev,
								passenger: e.target.value,
							}))
						}
					/>
					<label>
						<Toggle
							value={drawParameters.doShowPassenger}
							onChange={(value) => {
								setDrawParameters((prev) => ({
									...prev,
									doShowPassenger: value,
								}));
							}}
						/>
						<span>{t('editor.cr.jisuanjikepiao2010.purchaseInfo.showPassengerInfo')}</span>
					</label>
				</div>
			</TicketFormLabel>
		</>
	);
};
