'use client';

import { useLocale } from '@/utils/hooks/useLocale';
import { TicketFormLabel } from '../../../../TicketEditorCompo/EditorShell';
import Toggle from '../../../../InfrastructureCompo/Toggle';
import { DescriptionButton } from '@/components/InfrastructureCompo/DescriptionButton';
import { purchaseMethodList } from '../../value';
import { PurchaseMethod } from '../../type';
import { CRWideTicket_EditorProps } from './CRWideTicket_EditorProps';

type CRWideTicket_PurchaseMethodFieldsProps = Pick<CRWideTicket_EditorProps, 'drawParameters' | 'setDrawParameters'>;

export const CRWideTicket_PurchaseMethodFields = ({ drawParameters, setDrawParameters }: CRWideTicket_PurchaseMethodFieldsProps) => {
	const { t } = useLocale();

	return (
		<TicketFormLabel
			label={
				<div>
					{t('editor.common.purchaseInfo.purchaseMethod')}
					<DescriptionButton>
						<div className="flex flex-row gap-1 flex-wrap">
							{Object.entries(
								purchaseMethodList.reduce<Record<string, PurchaseMethod[]>>((acc, item) => {
									(acc[item.type] ||= []).push(item);
									return acc;
								}, {}),
							).map(([type, items]) => (
								<div key={type} className="w-full">
									<div className="text-sm font-semibold mt-2 mb-1">{t(type)}</div>
									<div className="flex flex-wrap gap-2">
										{items.map((purchaseMethodItem) => {
											return (
												<label key={purchaseMethodItem.type + '_' + purchaseMethodItem.title} className="flex items-center gap-2">
													<span
														className={
															purchaseMethodItem.title.length === 1
																? 'border-black dark:border-white flex justify-center items-center border rounded-[20px] text-[13px] w-[18px] h-[18px]'
																: ''
														}
													>
														{purchaseMethodItem.title}
													</span>
													<span className="text-[12px] text-[#242424] dark:text-neutral-100">{t(purchaseMethodItem.desc)}</span>
												</label>
											);
										})}
									</div>
								</div>
							))}
						</div>
					</DescriptionButton>
				</div>
			}
		>
			<div className="flex flex-row gap-1 flex-wrap">
				{Object.entries(
					purchaseMethodList.reduce<Record<string, PurchaseMethod[]>>((acc, item) => {
						(acc[item.type] ||= []).push(item);
						return acc;
					}, {}),
				).map(([type, items]) => (
					<div key={type} className="w-full">
						<div className="text-sm font-semibold mt-1">{t(type)}</div>
						<div className="flex flex-wrap gap-1">
							{items.map((purchaseMethodItem) => {
								const isChecked = drawParameters.purchaseMethod.some((pm) => pm === purchaseMethodItem.title);
								return (
									<label title={t(purchaseMethodItem.desc)} key={purchaseMethodItem.type + '_' + purchaseMethodItem.title} className="flex items-center">
										<input
											type="checkbox"
											checked={isChecked}
											onChange={() => {
												if (isChecked) {
													setDrawParameters((prev) => ({
														...prev,
														purchaseMethod: prev.purchaseMethod.filter((j) => !(j === purchaseMethodItem.title)),
													}));
												} else {
													setDrawParameters((prev) => ({
														...prev,
														purchaseMethod: [...prev.purchaseMethod, purchaseMethodItem.title],
													}));
												}
											}}
										/>
										<span
											className={
												drawParameters.doPurchaseMethodHaveCircle
													? purchaseMethodItem.title.length === 1
														? 'border-black dark:border-white flex justify-center items-center border rounded-[20px] text-[13px] w-[18px] h-[18px]'
														: ''
													: ''
											}
										>
											{purchaseMethodItem.title}
										</span>
									</label>
								);
							})}
						</div>
					</div>
				))}
				<label>
					<Toggle
						value={drawParameters.doPurchaseMethodHaveCircle}
						onChange={(value) => {
							setDrawParameters((prev) => ({
								...prev,
								doPurchaseMethodHaveCircle: value,
							}));
						}}
					/>
					<span>{t('editor.cr.jisuanjikepiao2010.purchaseInfo.addCircleToPurchaseMethod')}</span>
				</label>
			</div>
		</TicketFormLabel>
	);
};
