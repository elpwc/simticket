'use client';

import { TextAlign } from '@/utils/utils';
import { useLocale } from '@/utils/hooks/useLocale';
import { TicketFormLabel } from '../../../../TicketEditorCompo/EditorShell';
import Toggle from '../../../../InfrastructureCompo/Toggle';
import PrettyInputRadioGroup from '../../../../InfrastructureCompo/PrettyInputRadioGroup/PrettyInputRadioGroup';
import { messageList } from '../../value';
import { CRWideTicket_EditorProps } from './CRWideTicket_EditorProps';

type CRWideTicket_MessageFieldsProps = Pick<CRWideTicket_EditorProps, 'drawParameters' | 'setDrawParameters'>;

export const CRWideTicket_MessageFields = ({ drawParameters, setDrawParameters }: CRWideTicket_MessageFieldsProps) => {
	const { t } = useLocale();

	return (
		<TicketFormLabel
			label={
				<>
					<span>{t('editor.cr.jisuanjikepiao2010.ticketNoInfo.message')}</span>
					<Toggle
						value={drawParameters.doShowMessage}
						onChange={(value) => {
							setDrawParameters((prev) => ({
								...prev,
								doShowMessage: value,
							}));
						}}
					/>
				</>
			}
		>
			<div>
				<textarea
					className="w-full h-[100px]"
					value={drawParameters.message}
					onChange={(e) =>
						setDrawParameters((prev) => ({
							...prev,
							message: e.target.value,
						}))
					}
				/>

				<label>
					<span>{t('editor.cr.jisuanjikepiao2010.ticketNoInfo.showMessageBorder')}</span>
					<Toggle
						value={drawParameters.showMessageBorder}
						onChange={(value) => {
							setDrawParameters((prev) => ({
								...prev,
								showMessageBorder: value,
							}));
						}}
					/>
				</label>
				<PrettyInputRadioGroup
					list={[
						{
							value: TextAlign.Left.toString(),
							title: t('editor.cr.jisuanjikepiao2010.ticketNoInfo.align.left'),
						},
						{
							value: TextAlign.Center.toString(),
							title: t('editor.cr.jisuanjikepiao2010.ticketNoInfo.align.center'),
						},
						{
							value: TextAlign.Right.toString(),
							title: t('editor.cr.jisuanjikepiao2010.ticketNoInfo.align.right'),
						},
						{
							value: TextAlign.JustifyBetween.toString(),
							title: t('editor.cr.jisuanjikepiao2010.ticketNoInfo.align.justifyBetween'),
						},
						{
							value: TextAlign.JustifyEvenly.toString(),
							title: t('editor.cr.jisuanjikepiao2010.ticketNoInfo.align.justifyEvenly'),
						},
						{
							value: TextAlign.JustifyAround.toString(),
							title: t('editor.cr.jisuanjikepiao2010.ticketNoInfo.align.justifyAround'),
						},
					]}
					value={drawParameters.messageAlign.toString()}
					onChange={(value: string) => {
						setDrawParameters((prev) => ({
							...prev,
							messageAlign: Number(value) as TextAlign,
						}));
					}}
					placeholder={t('SaveImageModal.customizeSizeTab.buttonTitle')}
					doNotShowInputBox
				/>
				<p>{t('editor.cr.jisuanjikepiao2010.ticketNoInfo.presetText')}</p>
				<PrettyInputRadioGroup
					list={messageList.map((messageListItem) => {
						return {
							value: messageListItem,
							title: messageListItem.text,
						};
					})}
					value={messageList.find((item) => item.text === drawParameters.message)}
					onChange={(value: (typeof messageList)[0]) => {
						setDrawParameters((prev) => ({
							...prev,
							message: value.text,
							messageAlign: value.align,
							showMessageBorder: value.showBorder,
						}));
					}}
					placeholder={t('SaveImageModal.customizeSizeTab.buttonTitle')}
					doNotShowInputBox
				/>
			</div>
		</TicketFormLabel>
	);
};
