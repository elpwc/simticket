'use client';

import { useLocale } from '@/utils/hooks/useLocale';
import { EditorFormShell } from '../../../TicketEditorCompo/EditorShell';
import {
	CRWideTicket_EditorProps,
	CRWideTicket_TicketFaceFields,
	CRWideTicket_StationInfoFields,
	CRWideTicket_TrainInfoFields,
	CRWideTicket_PurchaseInfoFields,
	CRWideTicket_SerialInfoFields,
} from './editorComponents';

export type { CRWideTicket_EditorProps };

export const DefaultEditor = ({
	drawParameters,
	setDrawParameters,
	offsetContent,
	setOffsetContent,
	TMIS,
	setTMIS,
	machineNo,
	setMachineNo,
	purchaseDate,
	setPurchaseDate,
}: CRWideTicket_EditorProps) => {
	const { t } = useLocale();

	return (
		<EditorFormShell defaultSectionId="trip" sectionOrder={['trip', 'style', 'purchase', 'serial']}>
			<EditorFormShell.Section id="trip" label={t('editor.cr.jisuanjikepiao2010.shell.trip')} description={t('editor.cr.jisuanjikepiao2010.shell.tripDesc')}>
				{/* <div className="editor-form-shell__quick">
          <button
            type="button"
            className="editor-form-shell__quick-btn"
            onClick={() => {
              const preset = CRPresetStations[Math.floor(Math.random() * CRPresetStations.length)];
              setDrawParameters((prev) => ({ ...prev, ...preset }));
            }}
          >
            {t('editor.cr.jisuanjikepiao2010.shell.randomPreset')}
          </button>
        </div> */}
				<CRWideTicket_TicketFaceFields
					drawParameters={drawParameters}
					setDrawParameters={setDrawParameters}
					offsetContent={offsetContent}
					setOffsetContent={setOffsetContent}
					showHkWestKowloonStyle
					showTicketType
				/>
				<CRWideTicket_StationInfoFields drawParameters={drawParameters} setDrawParameters={setDrawParameters} showForeignNameInputs showZhanEnglishToggles />
				<CRWideTicket_TrainInfoFields drawParameters={drawParameters} setDrawParameters={setDrawParameters} />
			</EditorFormShell.Section>
			<EditorFormShell.Section id="purchase" label={t('editor.cr.jisuanjikepiao2010.shell.purchase')} description={t('editor.cr.jisuanjikepiao2010.shell.purchaseDesc')}>
				<CRWideTicket_PurchaseInfoFields drawParameters={drawParameters} setDrawParameters={setDrawParameters} showRightUpContent />
			</EditorFormShell.Section>
			<EditorFormShell.Section id="serial" label={t('editor.cr.jisuanjikepiao2010.shell.serial')} description={t('editor.cr.jisuanjikepiao2010.shell.serialDesc')}>
				<CRWideTicket_SerialInfoFields
					drawParameters={drawParameters}
					setDrawParameters={setDrawParameters}
					TMIS={TMIS}
					setTMIS={setTMIS}
					machineNo={machineNo}
					setMachineNo={setMachineNo}
					purchaseDate={purchaseDate}
					setPurchaseDate={setPurchaseDate}
					showPurchaseCertExtended
					showMessage
				/>
			</EditorFormShell.Section>
		</EditorFormShell>
	);
};
