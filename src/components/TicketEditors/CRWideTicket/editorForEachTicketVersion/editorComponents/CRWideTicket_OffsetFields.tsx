'use client';

import { CRWideTicket_EditorProps } from './CRWideTicket_EditorProps';

type CRWideTicket_OffsetFieldsProps = Pick<CRWideTicket_EditorProps, 'offsetContent' | 'setOffsetContent'>;

export const CRWideTicket_OffsetFields = ({ offsetContent, setOffsetContent }: CRWideTicket_OffsetFieldsProps) => {
	return (
		<div className="flex grid-cols-3">
			<label className="flex items-center">
				X
				<input className="max-w-[60px]" type="number" value={offsetContent[0]} onChange={(e) => setOffsetContent([e.target.value, offsetContent[1]])} />
			</label>
			<label className="flex items-center">
				Y
				<input className="max-w-[60px]" type="number" value={offsetContent[1]} onChange={(e) => setOffsetContent([offsetContent[0], e.target.value])} />
			</label>
			<button
				className="w-[max-content] text-[12px]"
				style={{
					borderRadius: '4px 0 0 4px',
					padding: '4px 4px',
					marginRight: 0,
				}}
				onClick={() => {
					setOffsetContent(['0', '0']);
				}}
			>
				<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
					<path fillRule="evenodd" d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z" />
					<path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466" />
				</svg>
			</button>
			<button
				className="w-[max-content] text-[12px]"
				style={{
					borderRadius: '0 4px 4px 0',
					padding: '4px 4px',
					marginLeft: 0,
					borderLeft: 'none',
				}}
				onClick={() => {
					setOffsetContent([(Math.random() * 100 - 50).toFixed(0), (Math.random() * 80 - 40).toFixed(0)]);
				}}
			>
				<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
					<path
						fillRule="evenodd"
						d="M0 3.5A.5.5 0 0 1 .5 3H1c2.202 0 3.827 1.24 4.874 2.418.49.552.865 1.102 1.126 1.532.26-.43.636-.98 1.126-1.532C9.173 4.24 10.798 3 13 3v1c-1.798 0-3.173 1.01-4.126 2.082A9.6 9.6 0 0 0 7.556 8a9.6 9.6 0 0 0 1.317 1.918C9.828 10.99 11.204 12 13 12v1c-2.202 0-3.827-1.24-4.874-2.418A10.6 10.6 0 0 1 7 9.05c-.26.43-.636.98-1.126 1.532C4.827 11.76 3.202 13 1 13H.5a.5.5 0 0 1 0-1H1c1.798 0 3.173-1.01 4.126-2.082A9.6 9.6 0 0 0 6.444 8a9.6 9.6 0 0 0-1.317-1.918C4.172 5.01 2.796 4 1 4H.5a.5.5 0 0 1-.5-.5"
					/>
					<path d="M13 5.466V1.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384l-2.36 1.966a.25.25 0 0 1-.41-.192m0 9v-3.932a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384l-2.36 1.966a.25.25 0 0 1-.41-.192" />
				</svg>
			</button>
		</div>
	);
};
