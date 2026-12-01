'use client';

import { useLocale } from '@/utils/hooks/useLocale';
import { TicketFormLabel } from '../../../../TicketEditorCompo/EditorShell';
import TitleContainer from '../../../../InfrastructureCompo/TitleContainer';
import { EditorProps } from './EditorProps';
import { PriceFields } from './PriceFields';
import { RightUpContentFields } from './RightUpContentFields';
import { PurchaseCertRadiosOnly } from './PurchaseCertRadiosOnly';
import { PassengerFields } from './PassengerFields';
import { PurchaseMethodFields } from './PurchaseMethodFields';
import { InfoFields } from './InfoFields';

type PurchaseInfoFieldsProps = Pick<EditorProps, 'drawParameters' | 'setDrawParameters'> & {
	showPriceType?: boolean;
	showRightUpContent?: boolean;
	showSoldPlaceDown?: boolean;
};

export const PurchaseInfoFields = ({ drawParameters, setDrawParameters, showPriceType, showRightUpContent, showSoldPlaceDown }: PurchaseInfoFieldsProps) => {
	const { t } = useLocale();

	return (
		<TitleContainer title={t('editor.common.purchaseInfo.title')} className="flex flex-wrap">
			<PriceFields drawParameters={drawParameters} setDrawParameters={setDrawParameters} showPriceType={showPriceType} />
			<TicketFormLabel label={t('editor.common.purchaseInfo.soldPlace')}>
				<input
					className=""
					value={drawParameters.soldplace}
					onChange={(e) =>
						setDrawParameters((prev) => ({
							...prev,
							soldplace: e.target.value,
						}))
					}
				/>
			</TicketFormLabel>
			{showRightUpContent && <RightUpContentFields drawParameters={drawParameters} setDrawParameters={setDrawParameters} showSoldPlaceDown={showSoldPlaceDown} />}
			<PurchaseCertRadiosOnly drawParameters={drawParameters} setDrawParameters={setDrawParameters} />

			<PassengerFields drawParameters={drawParameters} setDrawParameters={setDrawParameters} />
			<PurchaseMethodFields drawParameters={drawParameters} setDrawParameters={setDrawParameters} />
			<InfoFields drawParameters={drawParameters} setDrawParameters={setDrawParameters} />
		</TitleContainer>
	);
};
