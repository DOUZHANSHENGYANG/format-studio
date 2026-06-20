import { useEffect, useCallback, useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppStore } from './stores/appStore';
import { registry } from './engine';
import { CustomTitleBar } from './components/CustomTitleBar';
import { SettingsPanel } from './components/SettingsPanel';
import { Toolbar } from './components/Toolbar';
import { EditorArea } from './components/EditorArea';
import { StatusBar } from './components/StatusBar';
import { Toast } from './components/Toast';
import './App.css';

function App() {
  const { t } = useTranslation();
  const darkMode = useAppStore((s) => s.darkMode);
  const inputText = useAppStore((s) => s.inputText);
  const currentFormat = useAppStore((s) => s.currentFormat);
  const setFormattedText = useAppStore((s) => s.setFormattedText);
  const setInputText = useAppStore((s) => s.setInputText);

  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Disable right-click context menu
  useEffect(() => {
    const handler = (e: MouseEvent) => e.preventDefault();
    document.addEventListener('contextmenu', handler);
    return () => document.removeEventListener('contextmenu', handler);
  }, []);

  // Apply dark mode class to body
  useEffect(() => {
    document.body.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const showToast = useCallback((message: string) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastMessage(message);
    setToastVisible(true);
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 2000);
  }, []);

  const formatText = useCallback(
    async (text: string, format: string): Promise<string> => {
      if (!text.trim()) return '';
      try {
        return await registry.format(format, text);
      } catch (e) {
        return `${t('toast.formatError')}: ${e instanceof Error ? e.message : String(e)}`;
      }
    },
    [t]
  );

  const handleFormat = useCallback(async () => {
    const raw = inputText.trim();
    if (!raw) return;
    const formatted = await formatText(inputText, currentFormat);
    setInputText(formatted);
    setFormattedText(formatted);
    showToast(t('toast.formatted'));
  }, [inputText, currentFormat, formatText, setInputText, setFormattedText, showToast, t]);

  const handlePaste = useCallback(async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (!text.trim()) {
        showToast(t('toast.clipboardEmpty'));
        return;
      }
      setInputText(text);
      const formatted = await formatText(text, currentFormat);
      setFormattedText(formatted);
      showToast(t('toast.pasted'));
    } catch {
      showToast(t('toast.clipboardFail'));
    }
  }, [currentFormat, formatText, setInputText, setFormattedText, showToast, t]);

  // Auto-update preview when input changes
  useEffect(() => {
    let cancelled = false;
    formatText(inputText, currentFormat).then((formatted) => {
      if (!cancelled) setFormattedText(formatted);
    });
    return () => { cancelled = true; };
  }, [inputText, currentFormat, formatText, setFormattedText]);

  const charCount = inputText.length;
  const statusText = t('status.ready');

  return (
    <div className="app-window">
      <CustomTitleBar />
      <div className="app-content">
        <SettingsPanel />
        <Toolbar onPaste={handlePaste} onFormat={handleFormat} />
        <EditorArea onFormat={handleFormat} />
        <StatusBar statusText={statusText} charCount={charCount} />
      </div>
      <Toast message={toastMessage} visible={toastVisible} />
      <div id="toast-announcer" className="sr-only" aria-live="polite" />
    </div>
  );
}

export default App;
