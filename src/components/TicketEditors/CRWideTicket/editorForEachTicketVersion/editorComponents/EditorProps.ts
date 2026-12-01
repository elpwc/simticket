import { Dispatch, SetStateAction } from 'react';
import { CRWideTicketDrawParameters } from '../../type';

export type EditorProps = {
	drawParameters: CRWideTicketDrawParameters;
	setDrawParameters: Dispatch<SetStateAction<CRWideTicketDrawParameters>>;
	offsetContent: string[];
	setOffsetContent: Dispatch<SetStateAction<string[]>>;
	TMIS: string;
	setTMIS: Dispatch<SetStateAction<string>>;
	machineNo: string;
	setMachineNo: Dispatch<SetStateAction<string>>;
	purchaseDate: string;
	setPurchaseDate: Dispatch<SetStateAction<string>>;
};
