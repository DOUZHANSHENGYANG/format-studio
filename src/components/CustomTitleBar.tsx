import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { getCurrentWindow } from '@tauri-apps/api/window';
import { useAppStore } from '../stores/appStore';
import './CustomTitleBar.css';

const win = getCurrentWindow();

export function CustomTitleBar() {
  const { t } = useTranslation();
  const language = useAppStore((s) => s.language);
  const darkMode = useAppStore((s) => s.darkMode);
  const setLanguage = useAppStore((s) => s.setLanguage);
  const toggleDarkMode = useAppStore((s) => s.toggleDarkMode);
  const toggleSettings = useAppStore((s) => s.toggleSettings);

  const handleDragMouseDown = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.detail === 2) {
        win.toggleMaximize();
      } else if (e.buttons === 1) {
        win.startDragging();
      }
    },
    []
  );

  return (
    <div className="titlebar">
      <div
        className="titlebar-drag"
        data-tauri-drag-region
        onMouseDown={handleDragMouseDown}
      >
        <div className="window-icon" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="4 17 10 11 4 5" />
            <line x1="12" y1="19" x2="20" y2="19" />
          </svg>
        </div>
        <span>{t('app.name')}</span>
      </div>

      <div className="titlebar-actions">
        <div className="lang-selector" role="radiogroup" aria-label={t('lang.label')}>
          <button
            className={`lang-btn${language === 'zh' ? ' active' : ''}`}
            role="radio"
            aria-checked={language === 'zh'}
            aria-label="中文"
            onClick={() => setLanguage('zh')}
          >
            中
          </button>
          <button
            className={`lang-btn${language === 'en' ? ' active' : ''}`}
            role="radio"
            aria-checked={language === 'en'}
            aria-label="English"
            onClick={() => setLanguage('en')}
          >
            EN
          </button>
        </div>

        <button
          className="theme-toggle"
          aria-label={t(darkMode ? 'theme.light' : 'theme.dark')}
          onClick={toggleDarkMode}
        >
          {darkMode ? t('theme.light') : t('theme.dark')}
        </button>

        <button
          className="settings-btn"
          aria-label={t('settings.title')}
          onClick={toggleSettings}
        >
          {t('settings.title')}
        </button>

        <div className="titlebar-controls">
          <button
            type="button"
            aria-label={t('window.minimize')}
            onClick={() => win.minimize()}
          >
            −
          </button>
          <button
            type="button"
            aria-label={t('window.maximize')}
            onClick={() => win.toggleMaximize()}
          >
            □
          </button>
          <button
            type="button"
            className="close-btn"
            aria-label={t('window.close')}
            onClick={() => win.close()}
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
}
