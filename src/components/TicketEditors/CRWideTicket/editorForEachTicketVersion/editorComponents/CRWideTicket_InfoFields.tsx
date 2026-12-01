'use client';

import { useLocale } from '@/utils/hooks/useLocale';
import { TicketFormLabel } from '../../../../TicketEditorCompo/EditorShell';
import { Divider } from '../../../../InfrastructureCompo/Divider';
import PrettyInputRadioGroup from '../../../../InfrastructureCompo/PrettyInputRadioGroup/PrettyInputRadioGroup';
import { info1List, info2List, info3List } from '../../value';
import { CRWideTicket_EditorProps } from './CRWideTicket_EditorProps';

type CRWideTicket_InfoFieldsProps = Pick<CRWideTicket_EditorProps, 'drawParameters' | 'setDrawParameters'>;

export const CRWideTicket_InfoFields = ({ drawParameters, setDrawParameters }: CRWideTicket_InfoFieldsProps) => {
	const { t } = useLocale();

	return (
		<>
			<Divider />
			<TicketFormLabel label={t('editor.cr.jisuanjikepiao2010.purchaseInfo.info1.text')} className="border-t-[solid_1px_#ccc]">
				<div className="flex gap-3 flex-wrap">
					<PrettyInputRadioGroup
						list={[
							...info1List.map((info1Title) => {
								return {
									value: info1Title,
									title: info1Title,
								};
							}),
						]}
						value={drawParameters.info1}
						onChange={(value: string) => {
							setDrawParameters((prev) => ({ ...prev, info1: value }));
						}}
					/>
				</div>
			</TicketFormLabel>
			<Divider />
			<TicketFormLabel label={t('editor.cr.jisuanjikepiao2010.purchaseInfo.info2')} className="border-t-[#ccc_!important]">
				<div className="flex gap-3 flex-wrap">
					<PrettyInputRadioGroup
						name="info2"
						list={info2List.map((item) => ({
							title: item,
							value: item,
						}))}
						value={drawParameters.info2}
						onChange={(value: string) => {
							setDrawParameters((prev) => ({ ...prev, info2: value }));
						}}
					/>
				</div>
			</TicketFormLabel>
			<Divider />
			<TicketFormLabel label={t('editor.cr.jisuanjikepiao2010.purchaseInfo.info3')} className="border-t-[solid_1px_#ccc]">
				<div className="flex gap-3 flex-wrap">
					<PrettyInputRadioGroup
						name="info3"
						list={info3List.map((item) => ({
							title: item,
							value: item,
						}))}
						value={drawParameters.info3}
						onChange={(value: string) => {
							setDrawParameters((prev) => ({ ...prev, info3: value }));
						}}
					/>
				</div>
			</TicketFormLabel>
		</>
	);
};
