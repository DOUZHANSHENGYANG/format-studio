import { useTranslation } from 'react-i18next';
import './StatusBar.css';

export interface StatusBarProps {
  statusText: string;
  charCount: number;
}

export function StatusBar({ statusText, charCount }: StatusBarProps) {
  const { t } = useTranslation();

  return (
    <div className="status-bar">
      <span>{statusText}</span>
      <span>
        {charCount} {t('status.chars')}
      </span>
    </div>
  );
}
