'use client';

import { useLocale } from '@/utils/hooks/useLocale';
import { EditorFormShell } from '../../../TicketEditorCompo/EditorShell';
import { EditorProps, TicketFaceFields, StationInfoFields, TrainInfoFields, PurchaseInfoFields, SerialInfoFields } from './editorComponents';

export type { EditorProps };

export const DefaultEditor = ({ drawParameters, setDrawParameters, offsetContent, setOffsetContent, TMIS, setTMIS, machineNo, setMachineNo, purchaseDate, setPurchaseDate }: EditorProps) => {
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
				<TicketFaceFields
					drawParameters={drawParameters}
					setDrawParameters={setDrawParameters}
					offsetContent={offsetContent}
					setOffsetContent={setOffsetContent}
					showHkWestKowloonStyle
				/>
				<StationInfoFields drawParameters={drawParameters} setDrawParameters={setDrawParameters} showForeignNameInputs showZhanEnglishToggles />
				<TrainInfoFields drawParameters={drawParameters} setDrawParameters={setDrawParameters} />
			</EditorFormShell.Section>
			<EditorFormShell.Section id="purchase" label={t('editor.cr.jisuanjikepiao2010.shell.purchase')} description={t('editor.cr.jisuanjikepiao2010.shell.purchaseDesc')}>
				<PurchaseInfoFields drawParameters={drawParameters} setDrawParameters={setDrawParameters} showRightUpContent />
			</EditorFormShell.Section>
			<EditorFormShell.Section id="serial" label={t('editor.cr.jisuanjikepiao2010.shell.serial')} description={t('editor.cr.jisuanjikepiao2010.shell.serialDesc')}>
				<SerialInfoFields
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
