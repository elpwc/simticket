'use client';

import { useLocale } from '@/utils/hooks/useLocale';
import { TicketFormLabel } from '../../../../TicketEditorCompo/EditorShell';
import Toggle from '../../../../InfrastructureCompo/Toggle';
import TitleContainer from '../../../../InfrastructureCompo/TitleContainer';
import PrettyInputRadioGroup from '../../../../InfrastructureCompo/PrettyInputRadioGroup/PrettyInputRadioGroup';
import { CRWideTicketBgSelector } from '../../CRWideTicketBgSelector';
import { CRTicketBackGround, CRTicketType, TongPiaoStyle } from '../../type';
import { CRWideTicket_EditorProps } from './CRWideTicket_EditorProps';
import { CRWideTicket_OffsetFields } from './CRWideTicket_OffsetFields';
import { CRWideTicket_TicketNoInput } from './CRWideTicket_TicketNoInput';

type CRWideTicket_TicketFaceFieldsProps = Pick<CRWideTicket_EditorProps, 'drawParameters' | 'setDrawParameters' | 'offsetContent' | 'setOffsetContent'> & {
	showHkWestKowloonStyle?: boolean;
	showTicketType?: boolean;
};

export const CRWideTicket_TicketFaceFields = ({ drawParameters, setDrawParameters, offsetContent, setOffsetContent, showHkWestKowloonStyle, showTicketType }: CRWideTicket_TicketFaceFieldsProps) => {
	const { t } = useLocale();

	return (
		<TitleContainer title={t('editor.common.ticketFace.title')} className="flex flex-wrap gap-1">
			<TicketFormLabel label={t('editor.common.ticketFace.paper')}>
				<CRWideTicketBgSelector
					value={drawParameters.background}
					onChange={(value: CRTicketBackGround) =>
						setDrawParameters((prev) => ({
							...prev,
							background: value,
						}))
					}
				/>
			</TicketFormLabel>
			<TicketFormLabel label={t('editor.common.ticketFace.offset')}>
				<CRWideTicket_OffsetFields offsetContent={offsetContent} setOffsetContent={setOffsetContent} />
			</TicketFormLabel>
			<TicketFormLabel label={t('editor.common.ticketNoInfo.ticketNo')}>
				<CRWideTicket_TicketNoInput drawParameters={drawParameters} setDrawParameters={setDrawParameters} />
			</TicketFormLabel>
			<TicketFormLabel
				label={
					<>
						{t('editor.common.ticketFace.watermark')}
						<Toggle
							value={drawParameters.showWatermark}
							onChange={(value) => {
								setDrawParameters((prev) => ({
									...prev,
									showWatermark: value,
								}));
							}}
						/>
					</>
				}
			>
				<input
					className="text-red-400"
					value={drawParameters.watermark}
					onChange={(e) =>
						setDrawParameters((prev) => ({
							...prev,
							watermark: e.target.value,
						}))
					}
				/>
			</TicketFormLabel>
			{showHkWestKowloonStyle ? (
				<div className="ticket-form-label">
					&nbsp;
					<div className="flex flex-col">
						<label className="flex">
							<div>
								<Toggle
									value={drawParameters.isHKWestKowloonStyle}
									onChange={(value) => {
										if (value) {
											setDrawParameters((prev) => ({
												...prev,
												seatClass: '一等/First Class',
											}));
											setDrawParameters((prev) => ({
												...prev,
												doShowMessage: false,
											}));
											setDrawParameters((prev) => ({
												...prev,
												showSoldPlaceDown: true,
											}));
										} else {
											setDrawParameters((prev) => ({
												...prev,
												seatClass: '一等座',
											}));
											setDrawParameters((prev) => ({
												...prev,
												doShowMessage: true,
											}));
										}
										setDrawParameters((prev) => ({
											...prev,
											isHKWestKowloonStyle: value,
										}));
									}}
								/>
								{t('editor.cr.jisuanjikepiao2010.ticketFace.useHKWestKowloonStyle')}
							</div>
						</label>
						<label className="flex">
							<div>
								<Toggle
									value={drawParameters.showBorder}
									onChange={(value) => {
										setDrawParameters((prev) => ({
											...prev,
											showBorder: value,
										}));
									}}
								/>
								{t('editor.cr.jisuanjikepiao2010.ticketFace.showBorderForNonBorder')}
							</div>
						</label>
					</div>
				</div>
			) : (
				<div className="ticket-form-label">
					&nbsp;
					<div className="flex flex-col">
						<label className="flex">
							<div>
								<Toggle
									value={drawParameters.showBorder}
									onChange={(value) => {
										setDrawParameters((prev) => ({
											...prev,
											showBorder: value,
										}));
									}}
								/>
								{t('editor.cr.jisuanjikepiao2010.ticketFace.showBorderForNonBorder')}
							</div>
						</label>
					</div>
				</div>
			)}

			{false /* showTicketType 还未开发完，暂时不显示 */ && (
				<TicketFormLabel label={'车票类型'}>
					<PrettyInputRadioGroup
						value={drawParameters.ticketType}
						onChange={(value) => {
							if (value === CRTicketType.Tongpiao) {
								setDrawParameters((prev) => ({
									...prev,
									tongpiaoStyle: TongPiaoStyle.Old,
									ticketType: value,
								}));
							} else if (value !== CRTicketType.Tongpiao) {
								setDrawParameters((prev) => ({
									...prev,
									tongpiaoStyle: TongPiaoStyle.None,
									ticketType: value,
								}));
							}
						}}
						list={[
							{ value: CRTicketType.Normal, title: '普通车票' },
							{ value: CRTicketType.Tongpiao, title: '通票' },
							{ value: CRTicketType.Transition, title: '中转签证' },
							{ value: CRTicketType.Reimbursement, title: '报销凭证' },
							{ value: CRTicketType.ReplacementTicket, title: '补票' },
							{ value: CRTicketType.MemorialTicket, title: '纪念票' },
						]}
					/>
				</TicketFormLabel>
			)}
		</TitleContainer>
	);
};
