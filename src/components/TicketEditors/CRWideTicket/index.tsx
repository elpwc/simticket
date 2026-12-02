'use client';

import { useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import './index.css';
import TicketEditorTemplate from '../../TicketEditorCompo/TicketEditorTemplate';
import { decodeTicket } from '@/utils/utils';
import TitleContainer from '../../InfrastructureCompo/TitleContainer';
import { CRPresetStations, CRWideTicketDrawParametersInitialValues, MAG_TICKET_CANVAS_SIZE, PAPER_TICKET_CANVAS_SIZE, PAPER_TICKET_SIZE } from './value';
import { CRTicketBackGround, CRWideTicketDrawParameters, CRWideTicketVersion } from './type';
import { drawCRWideTicket } from './draw';
export { HuawenXinwei, SongTi, SongTiEn, HeiTi, TicketNoFont, TrainCodeFont } from './draw';
import { AppContext } from '@/app/app';
import { useLocale } from '@/utils/hooks/useLocale';
import { useSearchParams } from 'next/navigation';
import { CRWideTicketVersionSelector } from './CRWideTicketVersionSelector';
import { DefaultEditor } from './editorForEachTicketVersion/DefaultEditor';
import { Ver1996Editor } from './editorForEachTicketVersion/Ver1996Editor';
import { Ver1997Editor } from './editorForEachTicketVersion/Ver1997Editor';
import { Ver2000Editor } from './editorForEachTicketVersion/Ver2000Editor';
import { Ver2006Editor } from './editorForEachTicketVersion/Ver2006Editor';
import { Ver2007Editor } from './editorForEachTicketVersion/Ver2007Editor';
import { Ver2009Editor } from './editorForEachTicketVersion/Ver2009Editor';
import { Ver2011Editor } from './editorForEachTicketVersion/Ver2011Editor';
import { Ver2015Editor } from './editorForEachTicketVersion/Ver2015Editor';
import { Ver2022Editor } from './editorForEachTicketVersion/Ver2022Editor';
import { Ver2007HXEditor } from './editorForEachTicketVersion/Ver2007HXEditor';

const getCanvasSizeForBackground = (background: CRTicketBackGround): [number, number] => {
	switch (background) {
		case CRTicketBackGround.MagRed:
		case CRTicketBackGround.MagBlue:
		case CRTicketBackGround.MagNoneBackground:
			return MAG_TICKET_CANVAS_SIZE;
		case CRTicketBackGround.SoftRed:
		case CRTicketBackGround.SoftBlue:
		case CRTicketBackGround.SoftNoneBackground:
		default:
			return PAPER_TICKET_CANVAS_SIZE;
	}
};

export default function CRWideTicket() {
	const { t } = useLocale();
	const searchParams = useSearchParams();

	const canvasRef = useRef<HTMLCanvasElement>(null);
	const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
	const scaleXRef = useRef<(x: number) => number>(null);
	const scaleYRef = useRef<(y: number) => number>(null);
	const fontRef = useRef<(size: number, fontName: string) => string>(null);
	const drawGenerationRef = useRef(0);

	const [size, setSize] = useState(PAPER_TICKET_SIZE);
	const [canvasSize, setCanvasSize] = useState<[number, number]>(PAPER_TICKET_CANVAS_SIZE);

	const [isBgImageLoading, setIsBgImageLoading] = useState(false);
	const [isFontLoading, setIsFontLoading] = useState(false);
	const [isFlipSide, setIsFlipSide] = useState(false);

	const { editingTicketData, setEditingTicketData } = useContext(AppContext);
	const { copyEditingTicketDataToDrawParameters, setCopyEditingTicketDataToDrawParameters } = useContext(AppContext);

	const getInitialValues = () => {
		const comParam = searchParams.get('com');
		const ticketParam = searchParams.get('ticket');
		//const id = searchParams.get('id');
		let companyId = 0,
			ticketTypeId = 0;
		if (comParam !== null && !isNaN(Number(comParam))) {
			companyId = Number(comParam);
		}
		if (ticketParam !== null && !isNaN(Number(ticketParam))) {
			ticketTypeId = Number(ticketParam);
		}
		const ticketDataStr = searchParams.get('data');
		if (ticketDataStr !== null && ticketDataStr !== '' && companyId === 0 && ticketTypeId === 4) {
			const comParam = searchParams.get('com');
			const ticketParam = searchParams.get('ticket');
			let companyId = 0,
				ticketTypeId = 4;
			if (comParam !== null && !isNaN(Number(comParam))) {
				companyId = Number(comParam);
			}
			if (ticketParam !== null && !isNaN(Number(ticketParam))) {
				ticketTypeId = Number(ticketParam);
			}
			return decodeTicket(companyId, ticketTypeId, ticketDataStr);
		} else {
			return {
				...CRWideTicketDrawParametersInitialValues,
				...CRPresetStations[Math.floor(Math.random() * CRPresetStations.length)],
			};
		}
	};

	const [drawParameters, setDrawParameters] = useState<CRWideTicketDrawParameters>(() =>
		copyEditingTicketDataToDrawParameters && editingTicketData ? structuredClone(editingTicketData) : getInitialValues(),
	);

	const [offsetContent, setOffsetContent] = useState([drawParameters.offsetX.toString(), (0 - drawParameters.offsetY).toString()]);
	const [TMIS, setTMIS] = useState(drawParameters.serialCode.slice(0, 5));
	const [machineNo, setMachineNo] = useState(drawParameters.serialCode.slice(5, 10));
	const [purchaseDate, setPurchaseDate] = useState(drawParameters.serialCode.slice(10, 14));

	useEffect(() => {
		setDrawParameters((prev) => ({
			...prev,
			offsetX: Number(offsetContent[0]),
			offsetY: 0 - Number(offsetContent[1]),
		}));
	}, [offsetContent]);

	useEffect(() => {
		setDrawParameters((prev) => ({
			...prev,
			serialCode: `${TMIS}${machineNo}${purchaseDate}${drawParameters.ticketNo}`,
		}));
	}, [TMIS, machineNo, purchaseDate, drawParameters.ticketNo]);

	useEffect(() => {
		if (copyEditingTicketDataToDrawParameters && editingTicketData) {
			setDrawParameters(structuredClone(editingTicketData));
			setCopyEditingTicketDataToDrawParameters(false);
		}
	}, [copyEditingTicketDataToDrawParameters, editingTicketData, setCopyEditingTicketDataToDrawParameters]);

	const drawTicket = useCallback(() => {
		const expectedSize = getCanvasSizeForBackground(drawParameters.background);
		// Soft/Mag 尺寸尚未对齐时不画，等 canvasSize 更新并由 Template 完成缓冲尺寸切换后再画
		if (canvasSize[0] !== expectedSize[0] || canvasSize[1] !== expectedSize[1]) {
			return;
		}
		const canvas = canvasRef.current;
		if (!canvas || !ctxRef.current) return;

		const drawId = ++drawGenerationRef.current;
		const shouldCommit = () => drawId === drawGenerationRef.current;

		drawCRWideTicket(
			canvas,
			canvas.width || canvasSize[0],
			canvas.height || canvasSize[1],
			ctxRef.current,
			drawParameters,
			undefined,
			isFlipSide,
			() => {},
			() => {
				if (shouldCommit()) setIsBgImageLoading(true);
			},
			() => {
				if (shouldCommit()) setIsBgImageLoading(false);
			},
			undefined,
			undefined,
			shouldCommit,
		);
	}, [canvasSize, drawParameters, isFlipSide]);

	// 在绘制 effect 之前同步 Soft/Mag 画布逻辑尺寸，避免用旧尺寸画新背景
	useLayoutEffect(() => {
		const nextSize = getCanvasSizeForBackground(drawParameters.background);
		setIsBgImageLoading(true);
		setCanvasSize((prev) => (prev[0] === nextSize[0] && prev[1] === nextSize[1] ? prev : nextSize));
	}, [drawParameters.background]);

	useEffect(() => {
		drawTicket();
	}, [drawTicket, size, isFontLoading]);

	// 下のリスト更新（列表导入期间跳过，避免用 getInitialValues 覆盖待载入数据）
	useEffect(() => {
		if (copyEditingTicketDataToDrawParameters) return;
		setEditingTicketData(drawParameters);
	}, [drawParameters, copyEditingTicketDataToDrawParameters, setEditingTicketData]);

	useEffect(() => {
		setDrawParameters((prev) => ({
			...prev,
			qrCodeText: `${window.location.origin + window.location.pathname}?${drawParameters.station1}-${drawParameters.station2} No.${drawParameters.ticketNo} ${
				typeof drawParameters.date === 'string' && (drawParameters.date.includes('-') || drawParameters.date === '')
					? drawParameters.date
					: new Date(drawParameters.date).toISOString().slice(0, 10)
			} ${drawParameters.time} ${drawParameters.seatClass}车 ${drawParameters.carriage}${drawParameters.seat1}${drawParameters.seat2}号${drawParameters.seat3} ￥${drawParameters.price}元`,
		}));
	}, [
		drawParameters.ticketNo,
		drawParameters.station1,
		drawParameters.station2,
		drawParameters.date,
		drawParameters.time,
		drawParameters.carriage,
		drawParameters.seat1,
		drawParameters.seat2,
		drawParameters.seat3,
		drawParameters.seatClass,
		drawParameters.price,
	]);

	return (
		<TicketEditorTemplate
			onCanvasLoad={function (
				canvas: HTMLCanvasElement,
				ctx: CanvasRenderingContext2D | null,
				scaleX: (x: number) => number,
				scaleY: (y: number) => number,
				font: (size: number, fontName: string, isBold?: boolean) => string,
			): void {
				canvasRef.current = canvas;
				ctxRef.current = ctx;
				scaleXRef.current = scaleX;
				scaleYRef.current = scaleY;
				fontRef.current = font;
				drawTicket();
			}}
			canvasWidth={canvasSize[0]}
			canvasHeight={canvasSize[1]}
			canvasBorderRadius={drawParameters.background === CRTicketBackGround.MagBlue || drawParameters.background === CRTicketBackGround.MagRed ? 16 : 0}
			canvasShowShandow={drawParameters.background !== CRTicketBackGround.MagBlue && drawParameters.background !== CRTicketBackGround.MagRed}
			scaleXWidth={size[0]}
			scaleYWidth={size[1]}
			ticketData={drawParameters}
			saveFilename={`ticket_${drawParameters.station1}-${drawParameters.station2}`}
			isBgImageLoading={isBgImageLoading}
			isFontLoading={isFontLoading}
			onFlip={(isFlip: boolean) => {
				setIsFlipSide(isFlip);
			}}
			form={
				<div>
					<TitleContainer title={t('editor.cr.jisuanjikepiao2010.version.title')} className="flex flex-wrap gap-2">
						<CRWideTicketVersionSelector
							value={drawParameters.version}
							onChange={(value: CRWideTicketVersion, defaultBg: CRTicketBackGround) =>
								setDrawParameters((prev) => ({
									...prev,
									version: value,
									background: defaultBg,
								}))
							}
						/>
					</TitleContainer>
					{(() => {
						switch (drawParameters.version) {
							case CRWideTicketVersion.Default:
								return (
									<DefaultEditor
										drawParameters={drawParameters}
										setDrawParameters={setDrawParameters}
										offsetContent={offsetContent}
										setOffsetContent={setOffsetContent}
										TMIS={TMIS}
										setTMIS={setTMIS}
										machineNo={machineNo}
										setMachineNo={setMachineNo}
										purchaseDate={purchaseDate}
										setPurchaseDate={setPurchaseDate}
									/>
								);
							case CRWideTicketVersion.V1996:
								return (
									<Ver1996Editor
										drawParameters={drawParameters}
										setDrawParameters={setDrawParameters}
										offsetContent={offsetContent}
										setOffsetContent={setOffsetContent}
										TMIS={TMIS}
										setTMIS={setTMIS}
										machineNo={machineNo}
										setMachineNo={setMachineNo}
										purchaseDate={purchaseDate}
										setPurchaseDate={setPurchaseDate}
									/>
								);
							case CRWideTicketVersion.V1997:
								return (
									<Ver1997Editor
										drawParameters={drawParameters}
										setDrawParameters={setDrawParameters}
										offsetContent={offsetContent}
										setOffsetContent={setOffsetContent}
										TMIS={TMIS}
										setTMIS={setTMIS}
										machineNo={machineNo}
										setMachineNo={setMachineNo}
										purchaseDate={purchaseDate}
										setPurchaseDate={setPurchaseDate}
									/>
								);
							case CRWideTicketVersion.V2000:
								return (
									<Ver2000Editor
										drawParameters={drawParameters}
										setDrawParameters={setDrawParameters}
										offsetContent={offsetContent}
										setOffsetContent={setOffsetContent}
										TMIS={TMIS}
										setTMIS={setTMIS}
										machineNo={machineNo}
										setMachineNo={setMachineNo}
										purchaseDate={purchaseDate}
										setPurchaseDate={setPurchaseDate}
									/>
								);
							case CRWideTicketVersion.V2006:
								return (
									<Ver2006Editor
										drawParameters={drawParameters}
										setDrawParameters={setDrawParameters}
										offsetContent={offsetContent}
										setOffsetContent={setOffsetContent}
										TMIS={TMIS}
										setTMIS={setTMIS}
										machineNo={machineNo}
										setMachineNo={setMachineNo}
										purchaseDate={purchaseDate}
										setPurchaseDate={setPurchaseDate}
									/>
								);
							case CRWideTicketVersion.V2007:
								return (
									<Ver2007Editor
										drawParameters={drawParameters}
										setDrawParameters={setDrawParameters}
										offsetContent={offsetContent}
										setOffsetContent={setOffsetContent}
										TMIS={TMIS}
										setTMIS={setTMIS}
										machineNo={machineNo}
										setMachineNo={setMachineNo}
										purchaseDate={purchaseDate}
										setPurchaseDate={setPurchaseDate}
									/>
								);
							case CRWideTicketVersion.V2007HX:
								return (
									<Ver2007HXEditor
										drawParameters={drawParameters}
										setDrawParameters={setDrawParameters}
										offsetContent={offsetContent}
										setOffsetContent={setOffsetContent}
										TMIS={TMIS}
										setTMIS={setTMIS}
										machineNo={machineNo}
										setMachineNo={setMachineNo}
										purchaseDate={purchaseDate}
										setPurchaseDate={setPurchaseDate}
									/>
								);
							case CRWideTicketVersion.V2009:
								return (
									<Ver2009Editor
										drawParameters={drawParameters}
										setDrawParameters={setDrawParameters}
										offsetContent={offsetContent}
										setOffsetContent={setOffsetContent}
										TMIS={TMIS}
										setTMIS={setTMIS}
										machineNo={machineNo}
										setMachineNo={setMachineNo}
										purchaseDate={purchaseDate}
										setPurchaseDate={setPurchaseDate}
									/>
								);
							case CRWideTicketVersion.V2011:
								return (
									<Ver2011Editor
										drawParameters={drawParameters}
										setDrawParameters={setDrawParameters}
										offsetContent={offsetContent}
										setOffsetContent={setOffsetContent}
										TMIS={TMIS}
										setTMIS={setTMIS}
										machineNo={machineNo}
										setMachineNo={setMachineNo}
										purchaseDate={purchaseDate}
										setPurchaseDate={setPurchaseDate}
									/>
								);
							case CRWideTicketVersion.V2015:
								return (
									<Ver2015Editor
										drawParameters={drawParameters}
										setDrawParameters={setDrawParameters}
										offsetContent={offsetContent}
										setOffsetContent={setOffsetContent}
										TMIS={TMIS}
										setTMIS={setTMIS}
										machineNo={machineNo}
										setMachineNo={setMachineNo}
										purchaseDate={purchaseDate}
										setPurchaseDate={setPurchaseDate}
									/>
								);
							case CRWideTicketVersion.V2022:
								return (
									<Ver2022Editor
										drawParameters={drawParameters}
										setDrawParameters={setDrawParameters}
										offsetContent={offsetContent}
										setOffsetContent={setOffsetContent}
										TMIS={TMIS}
										setTMIS={setTMIS}
										machineNo={machineNo}
										setMachineNo={setMachineNo}
										purchaseDate={purchaseDate}
										setPurchaseDate={setPurchaseDate}
									/>
								);
							default:
								return (
									<DefaultEditor
										drawParameters={drawParameters}
										setDrawParameters={setDrawParameters}
										offsetContent={offsetContent}
										setOffsetContent={setOffsetContent}
										TMIS={TMIS}
										setTMIS={setTMIS}
										machineNo={machineNo}
										setMachineNo={setMachineNo}
										purchaseDate={purchaseDate}
										setPurchaseDate={setPurchaseDate}
									/>
								);
						}
					})()}
				</div>
			}
		/>
	);
}
