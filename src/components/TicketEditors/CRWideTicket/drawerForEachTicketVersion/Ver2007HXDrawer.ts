import { CRTicketBackGround, RightUpContentType, TongPiaoStyle } from '../type';
import { CRTicketFlipSideText } from '../value';
import {
	BackgroundImageType,
	CRDrawerContext,
	draw1996CRStationName,
	draw1996RuanpiaofeiInfo,
	draw1996ShenfenzhengInfo,
	drawCRBarcode,
	drawCRCarriageSeat,
	drawCRCi,
	drawCRDateTime,
	drawCRFlipBody,
	drawCRFlipNotice,
	drawCRInfo1,
	drawCRInfo12,
	drawCRInfo2,
	drawCRInfo3,
	drawCRMessage,
	drawCRNewArrow,
	drawCRNewTongpiaoInfo,
	drawCROldArrow,
	drawCROldArrow1996,
	drawCROldTongpiaoTransferStation,
	drawCROldTongpiaoTransfer,
	drawCROldTongpiaoVia,
	drawCRPassenger,
	drawCRPrice,
	drawCRPrice1996_2000,
	drawCRPurchaseCert,
	drawCRPurchaseMethod,
	drawCRQRCode,
	drawCRRightUpCustom,
	drawCRRightUpFixedText,
	drawCRRightUpSoldPlace,
	drawCRRightUpTurnstile,
	drawCRRouteIdentifier,
	drawCRSeatClass,
	drawCRSeatClassOld,
	drawCRSerialCode,
	drawCRSoldPlaceDown,
	drawCRStationName,
	drawCRStationNameEn,
	drawCRTicketNo,
	drawCRWatermark,
	drawCRZhan,
	drawCRHexiehaoLisu,
} from './drawerUtils';

export const draw2007HXCRWideTicketFace = (d: CRDrawerContext) => {
	const { ctx, drawParameters, resizedScaleX, w, h, isBackgroundImageType, backgroundEdgeHori, backgroundEdgeVert, bg, onDone } = d;

	// eslint-disable-next-line complexity
	const draw = () => {
		// 清空
		ctx.clearRect(0, 0, w, h);

		const lineHeight = 100;
		const lineLeft = 140;
		const lineHeights = [0, 1, 2, 3, 4, 5, 6, 7].map((value) => value * lineHeight + 482);

		// 底图
		switch (drawParameters.background) {
			case CRTicketBackGround.MagRed:
			case CRTicketBackGround.MagBlue:
				ctx.drawImage(bg, 0, 0, w, h);
				break;
			case CRTicketBackGround.SoftRed:
			case CRTicketBackGround.SoftBlue:
				ctx.fillStyle = 'white';
				ctx.fillRect(0, 0, w, h);
				ctx.drawImage(bg, w * backgroundEdgeHori, h * backgroundEdgeVert, w * (1 - 2 * backgroundEdgeHori), h * (1 - 2 * backgroundEdgeVert));
				break;
			case CRTicketBackGround.MagNoneBackground:
			case CRTicketBackGround.SoftNoneBackground:
				break;
		}

		// border
		if (
			drawParameters.showBorder &&
			[CRTicketBackGround.SoftBlue, CRTicketBackGround.SoftRed, CRTicketBackGround.SoftNoneBackground, CRTicketBackGround.MagNoneBackground].includes(drawParameters.background)
		) {
			ctx.strokeStyle = 'gray';
			ctx.lineWidth = resizedScaleX(2);
			ctx.strokeRect(0, 0, w || 0, h || 0);
		}

		// 票号
		drawCRTicketNo(d, 118, 224);

		// 水印
		if (drawParameters.showWatermark) {
			drawCRWatermark(d, 350, 670);
		}

		// 右上角
		// 售票点
		drawCRRightUpSoldPlace(d, 555, 210);

		const offset2007HX_stationName = lineHeight * 1.8;
		// 中文站名
		drawCRStationName(d, 240, (drawParameters.doShowEnglish ? 335 : 365) + offset2007HX_stationName, drawParameters.station1, drawParameters.doUseHuaWenXinWei1, 452);
		const rightStationText = drawParameters.tongpiaoStyle === TongPiaoStyle.Old ? drawParameters.tongpiaoStation : drawParameters.station2;
		drawCRStationName(d, 1094, (drawParameters.doShowEnglish ? 335 : 365) + offset2007HX_stationName, rightStationText, drawParameters.doUseHuaWenXinWei2, 435);

		// 英文站名
		if (drawParameters.doShowEnglish) {
			const rightEnStationText = drawParameters.tongpiaoStyle === TongPiaoStyle.Old ? drawParameters.tongpiaoStationEn : drawParameters.station2en;
			drawCRStationNameEn(d, 183, 397 + offset2007HX_stationName, drawParameters.station1en);
			drawCRStationNameEn(d, 1072, 397 + offset2007HX_stationName, rightEnStationText);
		}

		// 车次
		let routeIdentifierX = 720;
		let routeIdentifierY = 324 + offset2007HX_stationName;
		// 箭头
		// 旧箭头
		drawCROldArrow(d, 716, 350 + offset2007HX_stationName);

		// 旧车次位置
		routeIdentifierX = 690;
		routeIdentifierY = 300 + offset2007HX_stationName;
		// “次”字
		if (drawParameters.routeIdentifier.length > 0) {
			drawCRCi(d, routeIdentifierX + (drawParameters.routeIdentifier.length > 6 ? 6 : drawParameters.routeIdentifier.length) * 23 + 160, routeIdentifierY + 8);
		}

		drawCRRouteIdentifier(d, routeIdentifierX, routeIdentifierY, false, true);

		// 座位类型
		drawCRSeatClass(d, 1223, lineHeights[0] - 70);

		let lineOffsetPx = 0;
		const offset2007HX_timedate = lineHeight * 1.4;

		if (drawParameters.tongpiaoStyle !== TongPiaoStyle.None) {
			// 旧通票 经由
			drawCROldTongpiaoVia(d, 167, lineHeights[0] - lineHeight / 5);
			// 旧通票 中转车种
			drawCROldTongpiaoTransfer(d, 1074, lineHeights[0] - lineHeight / 5);

			lineOffsetPx = lineHeight / 2;
			if (drawParameters.tongpiaoStyle === TongPiaoStyle.Old) {
				drawCROldTongpiaoTransferStation(d, 0, lineHeights[2] + lineOffsetPx);
			}
		}

		// 日期时间
		const ymdk_zh_y = lineHeights[0] + lineOffsetPx - 28;
		const ymdk_en_y = lineHeights[0] + lineOffsetPx + 12;
		const ymdk_y = lineHeights[0] + lineOffsetPx - 8;
		drawCRDateTime(d, 148, lineHeights[0] + lineOffsetPx - offset2007HX_timedate, ymdk_zh_y - offset2007HX_timedate, ymdk_en_y - offset2007HX_timedate, ymdk_y - offset2007HX_timedate, false);

		// 车厢座位
		drawCRCarriageSeat(d, 0, lineHeights[0] + lineOffsetPx - offset2007HX_timedate, ymdk_zh_y - offset2007HX_timedate, ymdk_en_y - offset2007HX_timedate, ymdk_y - offset2007HX_timedate, false);

		lineOffsetPx += lineHeight;

		// 价格
		drawCRPrice(d, 145, lineHeights[1] + lineOffsetPx);

		// 购票方式
		drawCRPurchaseMethod(d, 667, lineHeights[1] + lineOffsetPx);

		// 信息1 2
		if (drawParameters.tongpiaoStyle === TongPiaoStyle.New) {
			drawCRNewTongpiaoInfo(d, lineLeft, lineHeights[2] + lineOffsetPx);
		} else {
			drawCRInfo12(d, lineLeft, lineHeights[2] + lineOffsetPx);
		}

		// 信息3
		drawCRInfo3(d, 1200, lineHeights[2] + lineOffsetPx);

		// 身份证+姓名
		if (drawParameters.doShowPassenger) {
			drawCRPassenger(d, 133, lineHeights[4] + lineOffsetPx, true);
		}

		//QR
		if (drawParameters.doShowQRCode) {
			switch (isBackgroundImageType) {
				case BackgroundImageType.Mag:
					drawCRQRCode(d, 1310, 730, 280);
					break;
				case BackgroundImageType.Soft:
					drawCRQRCode(d, 1223, 730, 380);
					break;
			}
		}
		// code 下方购票处(固定y坐标，不使用lineHeights)
		drawCRSerialCode(d, lineLeft - 7, 1080);

		drawCRHexiehaoLisu(d, 1300, 1100);
		onDone?.();
	};

	draw();
};

export const drawDefaultCRWideTicketFlip = (d: CRDrawerContext) => {
	const { ctx, drawParameters, resizedScaleX, resizedScaleY, offsetScaleX, offsetScaleY, w, h, isMag, onDone } = d;

	const drawFlip = () => {
		// 清空
		ctx.clearRect(0, 0, w, h);

		// bg
		if (isMag) {
			ctx.fillStyle = '#000000';
		} else {
			ctx.fillStyle = '#ffffff';
		}
		ctx.fillRect(0, 0, w, h);

		if (isMag) {
			ctx.fillStyle = '#999999';
		} else {
			ctx.fillStyle = '#000000';
		}

		// border
		if (
			drawParameters.showBorder &&
			[CRTicketBackGround.SoftBlue, CRTicketBackGround.SoftRed, CRTicketBackGround.SoftNoneBackground, CRTicketBackGround.MagNoneBackground].includes(drawParameters.background)
		) {
			ctx.strokeStyle = 'gray';
			ctx.lineWidth = resizedScaleX(2);
			ctx.strokeRect(0, 0, w || 0, h || 0);
		}

		const mag_Y_offset = 50;

		drawCRFlipNotice(d, 242, 178 + (isMag ? mag_Y_offset : 0));
		drawCRFlipBody(d, 127, 175 + (isMag ? mag_Y_offset : 0), CRTicketFlipSideText);

		if (!isMag) {
			ctx.strokeStyle = 'black';
			ctx.fillRect(offsetScaleX(0, false), offsetScaleY(1016, false), resizedScaleX(1700), resizedScaleY(1098 - 1016));
		}

		onDone?.();
	};

	drawFlip();
};
