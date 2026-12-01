'use client';

import { useLocale } from '@/utils/hooks/useLocale';
import { TicketFormLabel } from '../../../../TicketEditorCompo/EditorShell';
import { getRandomCRTicketNo } from '../../utils';
import { CRWideTicket_EditorProps } from './CRWideTicket_EditorProps';

type CRWideTicket_SerialCodeFieldsProps = Pick<CRWideTicket_EditorProps, 'drawParameters' | 'setDrawParameters' | 'TMIS' | 'setTMIS' | 'machineNo' | 'setMachineNo' | 'purchaseDate' | 'setPurchaseDate'>;

export const CRWideTicket_SerialCodeFields = ({ drawParameters, setDrawParameters, TMIS, setTMIS, machineNo, setMachineNo, purchaseDate, setPurchaseDate }: CRWideTicket_SerialCodeFieldsProps) => {
	const { t } = useLocale();

	return (
		<TicketFormLabel label={t('editor.cr.jisuanjikepiao2010.ticketNoInfo.ticketSerialCode')}>
			<div>
				<input
					className="w-full"
					value={drawParameters.serialCode}
					onChange={(e) =>
						setDrawParameters((prev) => ({
							...prev,
							serialCode: e.target.value,
						}))
					}
				/>
				<div className="flex flex-col">
					<div className="flex flex-wrap">
						<label className="flex flex-col">
							TMIS
							<input className="w-[80px]" value={TMIS} onChange={(e) => setTMIS(e.target.value)} />
						</label>
						<label className="flex flex-col">
							{t('editor.cr.jisuanjikepiao2010.purchaseInfo.machineNo')}
							<input className="w-[80px]" value={machineNo} onChange={(e) => setMachineNo(e.target.value)} />
						</label>
						<label className="flex flex-col">
							{t('editor.cr.jisuanjikepiao2010.purchaseInfo.purchaseDate')}
							<input className="w-[80px]" value={purchaseDate} onChange={(e) => setPurchaseDate(e.target.value)} />
						</label>
						<label className="flex flex-col">
							<div className="flex items-center">
								{t('editor.common.ticketNoInfo.ticketNo')}
								<button
									className="m-0"
									onClick={() => {
										setDrawParameters((prev) => ({
											...prev,
											ticketNo: getRandomCRTicketNo(),
										}));
									}}
								>
									<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
										<path fillRule="evenodd" d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z" />
										<path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466" />
									</svg>
								</button>
							</div>
							<div className="flex">
								<input
									className="text-red-500 w-[130px]"
									value={drawParameters.ticketNo}
									onChange={(e) =>
										setDrawParameters((prev) => ({
											...prev,
											ticketNo: e.target.value,
										}))
									}
								/>
							</div>
						</label>
					</div>
				</div>
			</div>
		</TicketFormLabel>
	);
};
