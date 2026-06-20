import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { open } from '@tauri-apps/plugin-dialog';
import { useAppStore } from '../stores/appStore';
import './SettingsPanel.css';

export function SettingsPanel() {
  const { t } = useTranslation();
  const settingsOpen = useAppStore((s) => s.settingsOpen);
  const storagePath = useAppStore((s) => s.storagePath);
  const setStoragePath = useAppStore((s) => s.setStoragePath);
  const [localPath, setLocalPath] = useState(storagePath);

  if (!settingsOpen) {
    return <div className="settings-panel hidden" />;
  }

  const handleBrowse = async () => {
    try {
      const selected = await open({
        directory: true,
        multiple: false,
        title: t('settings.browseTitle') || '选择数据存放文件夹',
      });
      if (selected && typeof selected === 'string') {
        setLocalPath(selected);
        setStoragePath(selected);
      }
    } catch (e) {
      console.error('Failed to open folder dialog:', e);
    }
  };

  return (
    <div className="settings-panel" role="region" aria-label={t('settings.title')}>
      <span className="settings-label">{t('settings.storageFolder')}</span>
      <input
        type="text"
        value={localPath}
        onChange={(e) => setLocalPath(e.target.value)}
        placeholder={t('settings.placeholder')}
        aria-label={t('settings.pathLabel')}
        readOnly
      />
      <button className="browse-btn" onClick={handleBrowse}>
        {t('settings.browse') || '浏览...'}
      </button>
    </div>
  );
}
