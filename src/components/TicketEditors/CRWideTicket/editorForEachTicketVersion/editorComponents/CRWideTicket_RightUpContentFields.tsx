'use client';

import { useLocale } from '@/utils/hooks/useLocale';
import { TicketFormLabel } from '../../../../TicketEditorCompo/EditorShell';
import Toggle from '../../../../InfrastructureCompo/Toggle';
import PrettyInputRadioGroup from '../../../../InfrastructureCompo/PrettyInputRadioGroup/PrettyInputRadioGroup';
import { RightUpContentType } from '../../type';
import { CRWideTicket_EditorProps } from './CRWideTicket_EditorProps';

type CRWideTicket_RightUpContentFieldsProps = Pick<CRWideTicket_EditorProps, 'drawParameters' | 'setDrawParameters'> & {
	showSoldPlaceDown?: boolean;
};

export const CRWideTicket_RightUpContentFields = ({ drawParameters, setDrawParameters, showSoldPlaceDown = true }: CRWideTicket_RightUpContentFieldsProps) => {
	const { t } = useLocale();

	return (
		<>
			<TicketFormLabel label={t('editor.common.purchaseInfo.turnstile')}>
				<input
					className=""
					value={drawParameters.turnstile}
					onChange={(e) =>
						setDrawParameters((prev) => ({
							...prev,
							turnstile: e.target.value,
						}))
					}
				/>
			</TicketFormLabel>
			<TicketFormLabel label={t('editor.cr.jisuanjikepiao2010.purchaseInfo.rightUpContentText')}>
				<div className="flex items-center flex-wrap">
					<PrettyInputRadioGroup
						list={[
							{
								value: RightUpContentType.None,
								title: t('editor.cr.jisuanjikepiao2010.purchaseInfo.rightUpContentTextNotShow'),
							},
							{ value: RightUpContentType.SoldPlace, title: '售票站' },
							{ value: RightUpContentType.Turnstile, title: '检票口' },
							{
								value: RightUpContentType.International,
								title: '国际联运',
							},
							{ value: RightUpContentType.Chebu, title: '列车补票' },
							{ value: RightUpContentType.Zhanbu, title: '到站补票' },
						]}
						value={drawParameters.rightUpContentType}
						onChange={(value: string) => {
							setDrawParameters((prev) => ({
								...prev,
								rightUpContentType: value as RightUpContentType,
							}));
						}}
						placeholder={t('SaveImageModal.customizeSizeTab.buttonTitle')}
					/>

					{showSoldPlaceDown && (
						<label>
							<Toggle
								value={drawParameters.showSoldPlaceDown}
								onChange={(value) => {
									setDrawParameters((prev) => ({
										...prev,
										showSoldPlaceDown: value,
									}));
								}}
							/>
							<span>{t('editor.cr.jisuanjikepiao2010.purchaseInfo.showSoldPlaceDown')}</span>
						</label>
					)}
				</div>
			</TicketFormLabel>
		</>
	);
};
