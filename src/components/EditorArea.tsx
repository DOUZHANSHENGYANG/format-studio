import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppStore } from '../stores/appStore';
import './EditorArea.css';

export interface EditorAreaProps {
  onFormat: () => void;
}

export function EditorArea({ onFormat }: EditorAreaProps) {
  const { t } = useTranslation();
  const inputText = useAppStore((s) => s.inputText);
  const formattedText = useAppStore((s) => s.formattedText);
  const setInputText = useAppStore((s) => s.setInputText);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setInputText(e.target.value);
    },
    [setInputText]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        onFormat();
      }
    },
    [onFormat]
  );

  const isEmpty = !inputText.trim();

  return (
    <div className="editor-area">
      <div className="left-panel">
        <div className="panel-header">
          <span className="label">{t('editor.inputLabel')}</span>
        </div>
        <textarea
          value={inputText}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={t('editor.placeholder')}
          aria-label={t('editor.inputLabel')}
          spellCheck={false}
        />
      </div>
      <div className="right-panel">
        <div className="panel-header">
          <span className="label">{t('editor.previewLabel')}</span>
        </div>
        <div
          className={`preview-box${isEmpty ? ' is-empty' : ''}`}
          aria-live="polite"
          aria-label={t('editor.previewLabel')}
        >
          {isEmpty ? t('editor.previewEmpty') : formattedText}
        </div>
      </div>
    </div>
  );
}
