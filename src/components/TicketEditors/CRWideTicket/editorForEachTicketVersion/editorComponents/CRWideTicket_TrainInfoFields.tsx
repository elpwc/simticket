'use client';

import { useLocale } from '@/utils/hooks/useLocale';
import { TicketFormLabel } from '../../../../TicketEditorCompo/EditorShell';
import Toggle from '../../../../InfrastructureCompo/Toggle';
import TitleContainer from '../../../../InfrastructureCompo/TitleContainer';
import { Divider } from '../../../../InfrastructureCompo/Divider';
import PrettyInputRadioGroup from '../../../../InfrastructureCompo/PrettyInputRadioGroup/PrettyInputRadioGroup';
import { DescriptionButton } from '@/components/InfrastructureCompo/DescriptionButton';
import { CRWideTicketTrainTypeSelector } from '../../CRWideTicketTrainTypeSelector';
import { CR_TRAIN_TYPE_ARRAY, seatType, sleepingCarSeatType } from '../../value';
import { CRWideTicket_EditorProps } from './CRWideTicket_EditorProps';

type CRWideTicket_TrainInfoFieldsProps = Pick<CRWideTicket_EditorProps, 'drawParameters' | 'setDrawParameters'>;

export const CRWideTicket_TrainInfoFields = ({ drawParameters, setDrawParameters }: CRWideTicket_TrainInfoFieldsProps) => {
	const { t } = useLocale();

	return (
		<TitleContainer title={t('editor.common.trainInfo.title')} className="flex flex-wrap gap-2">
			<TicketFormLabel label={t('editor.cr.jisuanjikepiao2010.trainInfo.routeIdentifier')}>
				<div className="flex gap-4 items-center flex-wrap">
					<input
						value={drawParameters.routeIdentifier}
						onChange={(e) =>
							setDrawParameters((prev) => ({
								...prev,
								routeIdentifier: e.target.value,
							}))
						}
					/>

					<label className="flex">
						<Toggle
							value={drawParameters.isRouteIdentifierOldStyle}
							onChange={(value) => {
								setDrawParameters((prev) => ({
									...prev,
									isRouteIdentifierOldStyle: value,
								}));
							}}
						/>
						<span>{t('editor.common.trainInfo.isRouteIdentifierOldStyle')}</span>
						<DescriptionButton modalTitle={''}>
							<p>{t('editor.common.trainInfo.isRouteIdentifierOldStyleDesc')}</p>
						</DescriptionButton>
					</label>
					<label className="">
						<Toggle
							value={drawParameters.routeIdentifier.substring(0, 1) === '0' ? true : false}
							onChange={(value) => {
								if (value) {
									if (drawParameters.routeIdentifier.substring(0, 1) !== '0') {
										setDrawParameters((prev) => ({
											...prev,
											routeIdentifier: '0' + prev.routeIdentifier,
										}));
									}
								} else {
									if (drawParameters.routeIdentifier.substring(0, 1) === '0') {
										setDrawParameters((prev) => ({
											...prev,
											routeIdentifier: prev.routeIdentifier.substring(1, prev.routeIdentifier.length),
										}));
									}
								}
							}}
						/>
						<span>{t('editor.common.trainInfo.returnTrain')}</span>
					</label>
				</div>
			</TicketFormLabel>
			<CRWideTicketTrainTypeSelector
				value={
					CR_TRAIN_TYPE_ARRAY.includes(
						drawParameters.routeIdentifier.substring(
							drawParameters.routeIdentifier.substring(0, 1) === '0' ? 1 : 0,
							drawParameters.routeIdentifier.substring(0, 1) === '0' ? 2 : 1,
						),
					)
						? drawParameters.routeIdentifier.substring(
								drawParameters.routeIdentifier.substring(0, 1) === '0' ? 1 : 0,
								drawParameters.routeIdentifier.substring(0, 1) === '0' ? 2 : 1,
							)
						: ''
				}
				onChange={(value: string) => {
					const routeIdentifierFirstChar = drawParameters.routeIdentifier.substring(
						drawParameters.routeIdentifier.substring(0, 1) === '0' ? 1 : 0,
						drawParameters.routeIdentifier.substring(0, 1) === '0' ? 2 : 1,
					);
					if (CR_TRAIN_TYPE_ARRAY.includes(routeIdentifierFirstChar)) {
						const routeIdentifierNumbersChar = drawParameters.routeIdentifier.substring(
							drawParameters.routeIdentifier.substring(0, 1) === '0' ? 2 : 1,
							drawParameters.routeIdentifier.length,
						);
						setDrawParameters((prev) => ({
							...prev,
							routeIdentifier: (prev.routeIdentifier.substring(0, 1) === '0' ? '0' : '') + value + routeIdentifierNumbersChar,
						}));
					} else {
						setDrawParameters((prev) => ({
							...prev,
							routeIdentifier: value + prev.routeIdentifier,
						}));
					}
				}}
			/>
			<TicketFormLabel label={t('editor.common.trainInfo.departureDate')}>
				<input
					type="date"
					value={drawParameters.date}
					onChange={(e) => {
						const value = e.target.value;
						setDrawParameters((prev) => ({
							...prev,
							date: value,
						}));
					}}
				/>
			</TicketFormLabel>
			<TicketFormLabel label={t('editor.common.trainInfo.departureTime')}>
				<input
					type="time"
					value={drawParameters.time}
					onChange={(e) =>
						setDrawParameters((prev) => ({
							...prev,
							time: e.target.value,
						}))
					}
				/>
			</TicketFormLabel>
			<Divider />
			<TicketFormLabel
				label={
					<div className="flex gap-2">
						{t('editor.common.trainInfo.carriage')}
						<label className="flex items-center text-[12px]">
							<input
								type="checkbox"
								checked={drawParameters.noCarriage}
								onChange={(e) => {
									setDrawParameters((prev) => ({
										...prev,
										noCarriage: e.target.checked,
									}));
								}}
							/>
							<span>{t('editor.common.trainInfo.noCarriage')}</span>
						</label>
						<label className="flex items-center text-[12px]">
							<input
								type="checkbox"
								checked={drawParameters.carriageFloor > 0}
								onChange={(e) => {
									setDrawParameters((prev) => ({
										...prev,
										carriageFloor: e.target.checked ? 1 : 0,
									}));
								}}
							/>
							<span>{t('editor.common.trainInfo.2FloorCarriage')}</span>
						</label>
					</div>
				}
			>
				<input
					className="w-full"
					value={drawParameters.carriage}
					onChange={(e) =>
						setDrawParameters((prev) => ({
							...prev,
							carriage: e.target.value,
						}))
					}
				/>
			</TicketFormLabel>
			{drawParameters.carriageFloor > 0 && (
				<TicketFormLabel label={t('editor.common.trainInfo.carriageFloor')}>
					<div>
						<PrettyInputRadioGroup
							list={[
								{ value: 1, title: '上层' },
								{ value: 2, title: '下层' },
								{ value: 0, title: '单层车厢' },
							]}
							value={drawParameters.carriageFloor}
							onChange={(value: number) => {
								setDrawParameters((prev) => ({
									...prev,
									carriageFloor: value,
								}));
							}}
							doNotShowInputBox
						/>
					</div>
				</TicketFormLabel>
			)}
			<TicketFormLabel label={t('editor.common.trainInfo.seatNo')}>
				<div>
					<input
						className="w-full"
						value={drawParameters.seat1}
						onChange={(e) =>
							setDrawParameters((prev) => ({
								...prev,
								seat1: e.target.value,
							}))
						}
					/>

					<PrettyInputRadioGroup
						list={[
							{ value: '无座', title: '无座' },
							{ value: '无号', title: '无号' },
							{ value: '准乘', title: '准乘' },
							{ value: '不对号入座', title: '不对号入座' },
							{ value: '', title: '正常' },
						]}
						value={drawParameters.seatStatus}
						onChange={(value: string) => {
							setDrawParameters((prev) => ({
								...prev,
								seatStatus: value,
							}));
						}}
						doNotShowInputBox
					/>
				</div>
			</TicketFormLabel>
			<TicketFormLabel label={t('editor.common.trainInfo.seat2')}>
				<PrettyInputRadioGroup
					list={[
						{ value: 'A', title: 'A' },
						{ value: 'B', title: 'B' },
						{ value: 'C', title: 'C' },
						{ value: 'D', title: 'D' },
						{ value: 'E', title: 'E' },
						{ value: 'F', title: 'F' },
					]}
					value={drawParameters.seat2}
					onChange={(value: string) => {
						setDrawParameters((prev) => ({ ...prev, seat2: value }));
					}}
				/>
			</TicketFormLabel>
			<TicketFormLabel label={t('editor.cr.jisuanjikepiao2010.trainInfo.seat3')}>
				<div className="flex gap-3 flex-wrap">
					<PrettyInputRadioGroup
						list={[
							{ value: '上铺', title: '上铺' },
							{ value: '中铺', title: '中铺' },
							{ value: '下铺', title: '下铺' },
						]}
						value={drawParameters.seat3}
						onChange={(value: string) => {
							setDrawParameters((prev) => ({ ...prev, seat3: value }));
						}}
					/>
				</div>
			</TicketFormLabel>
			<TicketFormLabel label={t('editor.cr.jisuanjikepiao2010.trainInfo.coolerType')}>
				<div className="flex gap-3 flex-wrap">
					<PrettyInputRadioGroup
						list={[
							{ value: '新空调', title: '新空调' },
							{ value: '空调', title: '空调' },
							{ value: '', title: '空' },
						]}
						value={drawParameters.seatClass.startsWith('空调') ? '空调' : drawParameters.seatClass.startsWith('新空调') ? '新空调' : ''}
						onChange={(value: string) => {
							let seatClassMain = '';
							if (drawParameters.seatClass.startsWith('空调')) {
								seatClassMain = drawParameters.seatClass.replace('空调', '').trim();
							} else if (drawParameters.seatClass.startsWith('新空调')) {
								seatClassMain = drawParameters.seatClass.replace('新空调', '').trim();
							} else {
								seatClassMain = drawParameters.seatClass;
							}
							setDrawParameters((prev) => ({
								...prev,
								seatClass: value + seatClassMain,
							}));
						}}
					/>
				</div>
			</TicketFormLabel>
			<TicketFormLabel label={t('editor.common.trainInfo.seatClass')}>
				<PrettyInputRadioGroup
					list={seatType.map((seatTypeItem) => {
						return { value: seatTypeItem, title: seatTypeItem };
					})}
					value={
						drawParameters.seatClass.startsWith('空调')
							? drawParameters.seatClass.replace('空调', '').trim()
							: drawParameters.seatClass.startsWith('新空调')
								? drawParameters.seatClass.replace('新空调', '').trim()
								: drawParameters.seatClass
					}
					onChange={(value: string) => {
						if (sleepingCarSeatType.includes(value)) {
							setDrawParameters((prev) => ({
								...prev,
								seat2: '',
								seat3: '下铺',
							}));
						} else {
							setDrawParameters((prev) => ({
								...prev,
								seat2: 'F',
								seat3: '',
							}));
						}

						setDrawParameters((prev) => ({
							...prev,
							seatClass: value,
						}));
					}}
				/>
			</TicketFormLabel>
		</TitleContainer>
	);
};
