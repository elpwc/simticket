'use client';

import { useLocale } from '@/utils/hooks/useLocale';
import { TicketFormLabel } from '../../../../TicketEditorCompo/EditorShell';
import PrettyInputRadioGroup from '../../../../InfrastructureCompo/PrettyInputRadioGroup/PrettyInputRadioGroup';
import { CROldPriceType } from '../../type';
import { CRWideTicket_EditorProps } from './CRWideTicket_EditorProps';

type CRWideTicket_PriceFieldsProps = Pick<CRWideTicket_EditorProps, 'drawParameters' | 'setDrawParameters'> & {
	showPriceType?: boolean;
};

export const CRWideTicket_PriceFields = ({ drawParameters, setDrawParameters, showPriceType }: CRWideTicket_PriceFieldsProps) => {
	const { t } = useLocale();

	return (
		<TicketFormLabel
			label={
				<>
					{t('editor.common.purchaseInfo.price')} {drawParameters.isHKWestKowloonStyle ? 'HK＄' : '￥'}
				</>
			}
		>
			<input
				value={drawParameters.price}
				onChange={(e) =>
					setDrawParameters((prev) => ({
						...prev,
						price: e.target.value,
					}))
				}
			/>
			{showPriceType && (
				<PrettyInputRadioGroup
					list={[
						{ value: CROldPriceType.FullPrice, title: '全价' },
						{ value: CROldPriceType.HalfPrice, title: '半价' },
						{ value: CROldPriceType.SupplementPrice, title: '补价' },
					]}
					value={drawParameters.priceType}
					onChange={(value: CROldPriceType) => {
						setDrawParameters((prev) => ({
							...prev,
							priceType: value,
						}));
					}}
					doNotShowInputBox
				/>
			)}
		</TicketFormLabel>
	);
};
