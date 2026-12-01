'use client';

import { useLocale } from '@/utils/hooks/useLocale';
import Toggle from '../../../../InfrastructureCompo/Toggle';
import { DescriptionButton } from '@/components/InfrastructureCompo/DescriptionButton';
import { HuawenXinwei } from '../../draw';

type WeibeitiToggleProps = {
	value: boolean;
	onChange: (value: boolean) => void;
};

export const WeibeitiToggle = ({ value, onChange }: WeibeitiToggleProps) => {
	const { t } = useLocale();

	return (
		<label>
			<Toggle value={value} onChange={onChange} />
			<span>
				{t('editor.cr.jisuanjikepiao2010.stationInfo.useWeibeiti.useText')}
				<span className={HuawenXinwei.className}>{t('editor.cr.jisuanjikepiao2010.stationInfo.useWeibeiti.weibeitiText')}</span>
				<DescriptionButton modalTitle={t('editor.cr.jisuanjikepiao2010.stationInfo.useWeibeiti.weibeitiText')}>
					<p>{t('editor.cr.jisuanjikepiao2010.stationInfo.useWeibeiti.desc1')}</p>
					<p>{t('editor.cr.jisuanjikepiao2010.stationInfo.useWeibeiti.desc2')}</p>
				</DescriptionButton>
			</span>
		</label>
	);
};
