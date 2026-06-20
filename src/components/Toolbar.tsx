import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppStore } from '../stores/appStore';
import './Toolbar.css';

const FORMAT_OPTIONS = [
  { value: 'json', label: 'JSON' },
  { value: 'xml', label: 'XML' },
  { value: 'sql', label: 'SQL' },
  { value: 'yaml', label: 'YAML' },
  { value: 'toml', label: 'TOML' },
  { value: 'csv', label: 'CSV' },
  { value: 'html', label: 'HTML' },
  { value: 'css', label: 'CSS' },
  { value: 'javascript', label: 'JavaScript' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'markdown', label: 'Markdown' },
  { value: 'plain', label: 'Plain Text' },
];

export interface ToolbarProps {
  onPaste: () => void;
  onFormat: () => void;
}

export function Toolbar({ onPaste, onFormat }: ToolbarProps) {
  const { t } = useTranslation();
  const currentFormat = useAppStore((s) => s.currentFormat);
  const setCurrentFormat = useAppStore((s) => s.setCurrentFormat);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      setCurrentFormat(e.target.value);
    },
    [setCurrentFormat]
  );

  return (
    <div className="toolbar" role="toolbar" aria-label={t('toolbar.label')}>
      <div className="format-selector">
        <label htmlFor="format-select">{t('toolbar.format')}</label>
        <select
          id="format-select"
          value={currentFormat}
          onChange={handleChange}
          aria-label={t('toolbar.formatSelect')}
        >
          {FORMAT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <button className="action-btn" onClick={onPaste} aria-label={t('toolbar.paste')}>
        {t('toolbar.paste')}
      </button>

      <button
        className="action-btn primary"
        onClick={onFormat}
        aria-label={t('toolbar.formatBtn')}
      >
        {t('toolbar.formatBtn')}
      </button>
    </div>
  );
}
