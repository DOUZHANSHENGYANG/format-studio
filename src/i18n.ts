import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  zh: {
    translation: {
      app: {
        name: '格式工坊',
      },
      lang: {
        label: '界面语言',
      },
      theme: {
        dark: '暗色模式',
        light: '亮色模式',
      },
      settings: {
        title: '设置',
        storageFolder: '数据存放文件夹',
        placeholder: '点击浏览选择文件夹...',
        pathLabel: '文件夹路径',
        save: '保存路径',
        browse: '浏览...',
        browseTitle: '选择数据存放文件夹',
      },
      toolbar: {
        label: '格式化工具',
        format: '格式',
        formatSelect: '选择格式',
        paste: '粘贴',
        formatBtn: '格式化',
      },
      editor: {
        inputLabel: '输入文本',
        previewLabel: '格式化预览',
        placeholder: '在此粘贴或输入文本…',
        previewEmpty: '输入内容后自动预览',
      },
      status: {
        ready: '就绪 · 绿色便携版',
        chars: '字符',
      },
      toast: {
        formatted: '已格式化',
        pasted: '已粘贴剪贴板内容',
        pathUpdated: '路径已更新',
        clipboardFail: '无法访问剪贴板，请手动粘贴 (Ctrl+V)',
        clipboardEmpty: '剪贴板为空',
        formatError: '格式化错误',
      },
      window: {
        minimize: '最小化',
        maximize: '最大化/还原',
        close: '关闭',
      },
    },
  },
  en: {
    translation: {
      app: {
        name: 'Format Studio',
      },
      lang: {
        label: 'Language',
      },
      theme: {
        dark: 'Dark Mode',
        light: 'Light Mode',
      },
      settings: {
        title: 'Settings',
        storageFolder: 'Data folder',
        placeholder: 'Click Browse to select a folder...',
        pathLabel: 'Folder path',
        save: 'Save path',
        browse: 'Browse...',
        browseTitle: 'Select data folder',
      },
      toolbar: {
        label: 'Formatting tools',
        format: 'Format',
        formatSelect: 'Select format',
        paste: 'Paste',
        formatBtn: 'Format',
      },
      editor: {
        inputLabel: 'Input text',
        previewLabel: 'Formatted preview',
        placeholder: 'Paste or type text here…',
        previewEmpty: 'Start typing to see a preview',
      },
      status: {
        ready: 'Ready · Portable',
        chars: 'chars',
      },
      toast: {
        formatted: 'Formatted',
        pasted: 'Pasted from clipboard',
        pathUpdated: 'Path updated',
        clipboardFail: 'Cannot access clipboard. Paste manually (Ctrl+V).',
        clipboardEmpty: 'Clipboard is empty',
        formatError: 'Format error',
      },
      window: {
        minimize: 'Minimize',
        maximize: 'Maximize/Restore',
        close: 'Close',
      },
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'zh',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

export default i18n;
