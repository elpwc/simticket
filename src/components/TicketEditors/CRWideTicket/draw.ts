import { fontsLoader } from '@/utils/utils';
import { CRTicketBackGround, CRWideTicketDrawParameters, CRWideTicketVersion } from './type';
import { CRWideTicketDrawParametersInitialValues, MAG_TICKET_CANVAS_SIZE, PAPER_TICKET_CANVAS_SIZE, PAPER_TICKET_SIZE } from './value';
import cr_red from '../../../assets/tickets/cr_red.png';
import cr_blue from '../../../assets/tickets/cr_blue.png';
import cr_mag_blue from '../../../assets/tickets/cr_mag_blue.png';
import cr_mag_red from '../../../assets/tickets/cr_mag_red.png';
import { getInitialMethods } from '@/components/TicketEditorCompo/TicketEditorTemplate';
import localFonts from 'next/font/local';
import { BackgroundImageType, createCRScaleFns, CRDrawerContext } from './drawerForEachTicketVersion/drawerUtils';
import { drawDefaultCRWideTicketFace, drawDefaultCRWideTicketFlip } from './drawerForEachTicketVersion/defaultDrawer';
import { draw1996CRWideTicketFace } from './drawerForEachTicketVersion/Ver1996Drawer';
import { draw1997CRWideTicketFace } from './drawerForEachTicketVersion/Ver1997Drawer';
import { draw2000CRWideTicketFace } from './drawerForEachTicketVersion/Ver2000Drawer';
import { draw2006CRWideTicketFace } from './drawerForEachTicketVersion/Ver2006Drawer';
import { draw2007CRWideTicketFace } from './drawerForEachTicketVersion/Ver2007Drawer';
import { draw2009CRWideTicketFace } from './drawerForEachTicketVersion/Ver2009Drawer';
import { draw2011CRWideTicketFace } from './drawerForEachTicketVersion/Ver2011Drawer';
import { draw2015CRWideTicketFace } from './drawerForEachTicketVersion/Ver2015Drawer';
import { draw2022CRWideTicketFace } from './drawerForEachTicketVersion/Ver2022Drawer';
import { draw2007HXCRWideTicketFace } from './drawerForEachTicketVersion/Ver2007HXDrawer';

export const HuawenXinwei = localFonts({
	src: '../../../assets/fonts/STXINWEI.woff2',
});
export const SongTi = localFonts({
	src: '../../../assets/fonts/LXGWNeoZhiSong.woff2',
});
export const SongTiEn = localFonts({
	src: '../../../assets/fonts/NimbusRomNo9L-Regu.woff2',
});
export const HeiTi = localFonts({
	src: '../../../assets/fonts/simhei.woff2',
});
export const TicketNoFont = localFonts({
	src: '../../../assets/fonts/cr_ticketNo.woff2',
});
export const TrainCodeFont = localFonts({
	src: '../../../assets/fonts/traincode.woff2',
});
export const HexiehaoLisu = localFonts({
	src: '../../../assets/fonts/hexiehao-LiSu.woff2',
});

export const drawCRWideTicket = (
	canvas: HTMLCanvasElement | null,
	width: number,
	height: number,
	ctx: CanvasRenderingContext2D | null,
	partialDrawParameters: Partial<CRWideTicketDrawParameters>,
	initialMethods:
		| {
				scaleX: (x: number) => number;
				scaleY: (y: number) => number;
				font: (size: number, fontName: string, isBold?: boolean) => string;
		  }
		| undefined = undefined,
	isFlip?: boolean,
	onDone?: () => void,
	onBgImageLoadStart?: () => void,
	onBgImageLoaded?: () => void,
	onFontLoadStart?: () => void,
	onFontLoaded?: () => void,
	/** 返回 false 时丢弃本次异步绘制（用于 Soft/Mag 尺寸切换时取消过期回调） */
	shouldCommit?: () => boolean,
) => {
	if (!ctx || !canvas) return;

	const canCommit = () => shouldCommit?.() ?? true;

	fontsLoader(
		[
			{ name: 'HuawenXinwei', file: '../../../assets/fonts/STXINWEI.woff2' },
			{ name: 'SongTi', file: '../../../assets/fonts/LXGWNeoZhiSong.woff2' },
			{ name: 'SongTiEn', file: '../../../assets/fonts/NimbusRomNo9L-Regu.woff2' },
			{ name: 'HeiTi', file: '../../../assets/fonts/simhei.woff2' },
			{ name: 'TicketNoFont', file: '../../../assets/fonts/cr_ticketNo.woff2' },
			{ name: 'TrainCodeFont', file: '../../../assets/fonts/traincode.woff2' },
			{ name: 'HexiehaoLisu', file: '../../../assets/fonts/hexiehao-LiSu.woff2' },
		],
		() => {
			onFontLoadStart?.();
		},
		() => {
			onFontLoaded?.();
		},
		() => {
			onFontLoaded?.();
		},
	);

	const drawParameters: CRWideTicketDrawParameters = {
		...CRWideTicketDrawParametersInitialValues,
		...partialDrawParameters,
	};

	const isMag = [CRTicketBackGround.MagRed, CRTicketBackGround.MagBlue, CRTicketBackGround.MagNoneBackground].includes(drawParameters.background || CRTicketBackGround.SoftRed);

	const w = canvas.width > width ? canvas.width : width;
	const h = canvas.height > height ? canvas.height : height;
	const backgroundEdgeHori = 0.04;
	const backgroundEdgeVert = 0.07;

	if (initialMethods === undefined) {
		if (isMag) {
			initialMethods = getInitialMethods(w || MAG_TICKET_CANVAS_SIZE[0], h || MAG_TICKET_CANVAS_SIZE[1], PAPER_TICKET_SIZE[0], PAPER_TICKET_SIZE[1], 1);
		} else {
			initialMethods = getInitialMethods(w || PAPER_TICKET_CANVAS_SIZE[0], h || PAPER_TICKET_CANVAS_SIZE[1], PAPER_TICKET_SIZE[0], PAPER_TICKET_SIZE[1], 1);
		}
	}

	const bg = new Image();
	/** 车票是红票还是蓝票 */
	let isBackgroundImageType = BackgroundImageType.Mag;
	switch (drawParameters.background) {
		case CRTicketBackGround.SoftRed:
			bg.src = cr_red.src;
			isBackgroundImageType = BackgroundImageType.Soft;
			break;
		case CRTicketBackGround.SoftBlue:
			bg.src = cr_blue.src;
			isBackgroundImageType = BackgroundImageType.Soft;
			break;
		case CRTicketBackGround.MagRed:
			bg.src = cr_mag_red.src;
			isBackgroundImageType = BackgroundImageType.Mag;
			break;
		case CRTicketBackGround.MagBlue:
			bg.src = cr_mag_blue.src;
			isBackgroundImageType = BackgroundImageType.Mag;
			break;
		case CRTicketBackGround.MagNoneBackground:
			isBackgroundImageType = BackgroundImageType.Mag;
			break;
		case CRTicketBackGround.SoftNoneBackground:
			isBackgroundImageType = BackgroundImageType.Soft;
			break;
	}

	const { resizedScaleX, resizedScaleY, offsetScaleX, offsetScaleY, resizedFont } = createCRScaleFns(initialMethods, isBackgroundImageType, drawParameters, backgroundEdgeHori, backgroundEdgeVert);

	const drawerContext: CRDrawerContext = {
		ctx,
		drawParameters,
		resizedScaleX,
		resizedScaleY,
		offsetScaleX,
		offsetScaleY,
		resizedFont,
		w,
		h,
		isMag,
		isBackgroundImageType,
		backgroundEdgeHori,
		backgroundEdgeVert,
		bg,
		onDone,
	};

	const drawByVersion = () => {
		switch (drawParameters.version) {
			case CRWideTicketVersion.V1996:
				draw1996CRWideTicketFace(drawerContext);
				break;
			case CRWideTicketVersion.V1997:
				draw1997CRWideTicketFace(drawerContext);
				break;
			case CRWideTicketVersion.V2000:
				draw2000CRWideTicketFace(drawerContext);
				break;
			case CRWideTicketVersion.V2006:
				draw2006CRWideTicketFace(drawerContext);
				break;
			case CRWideTicketVersion.V2007:
				draw2007CRWideTicketFace(drawerContext);
				break;
			case CRWideTicketVersion.V2007HX:
				draw2007HXCRWideTicketFace(drawerContext);
				break;
			case CRWideTicketVersion.V2009:
				draw2009CRWideTicketFace(drawerContext);
				break;
			case CRWideTicketVersion.V2011:
				draw2011CRWideTicketFace(drawerContext);
				break;
			case CRWideTicketVersion.V2015:
				draw2015CRWideTicketFace(drawerContext);
				break;
			case CRWideTicketVersion.V2022:
				draw2022CRWideTicketFace(drawerContext);
				break;
			case CRWideTicketVersion.Default:
			default:
				drawDefaultCRWideTicketFace(drawerContext);
				break;
		}
	};

	const drawFlipByVersion = () => {
		switch (drawParameters.version) {
			case CRWideTicketVersion.Default:
			default:
				drawDefaultCRWideTicketFlip(drawerContext);
				break;
		}
	};

	if (isFlip) {
		onBgImageLoadStart?.();
		if (!canCommit()) return;
		drawFlipByVersion();
		onBgImageLoaded?.();
	} else {
		onBgImageLoadStart?.();
		switch (drawParameters.background) {
			case CRTicketBackGround.SoftRed:
			case CRTicketBackGround.SoftBlue:
			case CRTicketBackGround.MagRed:
			case CRTicketBackGround.MagBlue: {
				// 有背景的：等图片就绪后再绘制；过期绘制直接丢弃，避免写到错误尺寸的 canvas 上
				const finishWithBg = () => {
					if (!canCommit()) return;
					drawByVersion();
					onBgImageLoaded?.();
				};
				if (bg.complete && bg.naturalWidth > 0) {
					finishWithBg();
				} else {
					bg.onload = finishWithBg;
					bg.onerror = () => {
						if (!canCommit()) return;
						onBgImageLoaded?.();
					};
				}
				break;
			}
			case CRTicketBackGround.MagNoneBackground:
			case CRTicketBackGround.SoftNoneBackground:
				if (!canCommit()) return;
				drawByVersion();
				onBgImageLoaded?.();
				break;
		}
	}
};
