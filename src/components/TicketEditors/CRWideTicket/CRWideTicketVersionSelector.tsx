import preview1996 from '../../../assets/tickets_preview/cr/1996.png';
import preview1997 from '../../../assets/tickets_preview/cr/1997.png';
import preview2000 from '../../../assets/tickets_preview/cr/2000.png';
import preview2006 from '../../../assets/tickets_preview/cr/2006.png';
import preview2007 from '../../../assets/tickets_preview/cr/2007.png';
import preview2007HX from '../../../assets/tickets_preview/cr/2007HX.png';
import preview2009 from '../../../assets/tickets_preview/cr/2009.png';
import preview2011 from '../../../assets/tickets_preview/cr/2011.png';
import preview2015 from '../../../assets/tickets_preview/cr/2015.png';
import preview2022 from '../../../assets/tickets_preview/cr/2022.png';
import './index.css';
import { CRTicketBackGround, CRWideTicketVersion } from './type';

interface Props {
	value: CRWideTicketVersion;
	onChange: (value: CRWideTicketVersion, defaultBg: CRTicketBackGround) => void;
}

const bgInfos = [
	{
		id: '1996',
		title: '1996版',
		img: preview1996.src,
		value: CRWideTicketVersion.V1996,
		defaultBg: CRTicketBackGround.SoftBlue,
		disabled: false,
	},
	{
		id: '1997',
		title: '1997版',
		img: preview1997.src,
		value: CRWideTicketVersion.V1997,
		defaultBg: CRTicketBackGround.SoftRed,
	},
	{
		id: '2000',
		title: '2000版',
		img: preview2000.src,
		value: CRWideTicketVersion.V2000,
		defaultBg: CRTicketBackGround.SoftRed,
	},
	{
		id: '2006',
		title: '2006版',
		img: preview2006.src,
		value: CRWideTicketVersion.V2006,
		defaultBg: CRTicketBackGround.SoftRed,
	},
	{
		id: '2007',
		title: '2007版',
		img: preview2007.src,
		value: CRWideTicketVersion.V2007,
		defaultBg: CRTicketBackGround.SoftRed,
	},
	{
		id: '2007HX',
		title: '和谐号',
		img: preview2007HX.src,
		value: CRWideTicketVersion.V2007HX,
		defaultBg: CRTicketBackGround.MagBlue,
	},
	{
		id: '2009',
		title: '2009版',
		img: preview2009.src,
		value: CRWideTicketVersion.V2009,
		defaultBg: CRTicketBackGround.MagBlue,
	},
	{
		id: '2011',
		title: '2011版',
		img: preview2011.src,
		value: CRWideTicketVersion.V2011,
		defaultBg: CRTicketBackGround.MagBlue,
	},
	{
		id: '2015',
		title: '2015版',
		img: preview2015.src,
		value: CRWideTicketVersion.V2015,
		defaultBg: CRTicketBackGround.MagBlue,
	},
	{
		id: '2022',
		title: '2022版',
		img: preview2022.src,
		value: CRWideTicketVersion.V2022,
		defaultBg: CRTicketBackGround.MagBlue,
	},
	{
		id: 'default',
		title: '通用版',
		img: preview2022.src,
		value: CRWideTicketVersion.Default,
		defaultBg: CRTicketBackGround.MagBlue,
	},
];

export const CRWideTicketVersionSelector = ({ value, onChange }: Props) => {
	return (
		<div className="flex flex-row gap-4 flex-wrap">
			{bgInfos.map((bgInfo) => {
				return (
					<label
						className={'CRWideTicketBgSelector-item flex-[50px] items-center' + (value === bgInfo.value ? ' selected' : '') + (bgInfo.disabled === true ? ' disabled' : '')}
						key={bgInfo.id}
						onClick={() => {
							if (bgInfo.disabled !== true) {
								onChange(bgInfo.value, bgInfo.defaultBg);
							}
						}}
					>
						<div className="flex flex-col items-center">
							<img src={bgInfo.img} alt={bgInfo.id} className="w-16 h-auto border border-[lab(88_0_-0.01)]" />
							{bgInfo.title}
						</div>
					</label>
				);
			})}
		</div>
	);
};
