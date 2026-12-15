import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { translateValue } from './dictionary';

/**
 * Language provider: Arabic (default, RTL) and English (LTR).
 *
 * The storefront's copy lives inline in the components, so instead of asking
 * every component to pass strings through a `t()` call, the provider translates
 * the rendered page with the dictionary in `dictionary.js`. Anything rendered
 * later (a page opened after the switch, a toast, a modal) is translated as it
 * appears, and switching back to Arabic restores the original text.
 *
 * The chosen language is remembered in localStorage, and <html lang/dir> is kept
 * in sync so the browser, screen readers and the layout all agree.
 */

const STORAGE_KEY = 'app-language';
const LANGUAGES = { ar: { dir: 'rtl', label: 'العربية' }, en: { dir: 'ltr', label: 'English' } };
const TRANSLATED_ATTRIBUTES = ['placeholder', 'title', 'aria-label', 'alt'];
const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE']);
// Form controls carry copy in their placeholder, but their content is a value.
const ATTRIBUTES_ONLY_TAGS = new Set(['TEXTAREA', 'INPUT', 'SELECT']);

// Kept outside the component so the Arabic originals survive a language change.
const originals = new WeakMap();
const touched = new Set();

const I18nContext = createContext({
  lang: 'ar',
  dir: 'rtl',
  isRtl: true,
  setLang: () => {},
  toggleLang: () => {},
  t: (value) => value,
});

const readStoredLang = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'en' || stored === 'ar' ? stored : 'ar';
  } catch (error) {
    return 'ar';
  }
};

const translateTextNode = (node) => {
  if (!originals.has(node)) originals.set(node, node.nodeValue);
  const translated = translateValue(node.nodeValue);
  if (translated !== node.nodeValue) node.nodeValue = translated;
};

const restoreTextNode = (node) => {
  const original = originals.get(node);
  if (original !== undefined && node.nodeValue !== original) node.nodeValue = original;
};

const translateAttributes = (element) => {
  if (element.hasAttribute('data-no-translate')) return;
  TRANSLATED_ATTRIBUTES.forEach((name) => {
    if (!element.hasAttribute(name)) return;
    let store = originals.get(element);
    if (!store) {
      store = {};
      originals.set(element, store);
    }
    if (store[name] === undefined) store[name] = element.getAttribute(name);
    const translated = translateValue(element.getAttribute(name));
    if (translated !== element.getAttribute(name)) element.setAttribute(name, translated);
  });
};

const restoreAttributes = (element) => {
  const store = originals.get(element);
  if (!store) return;
  Object.keys(store).forEach((name) => {
    if (element.getAttribute(name) !== store[name]) element.setAttribute(name, store[name]);
  });
};

const walk = (root, apply) => {
  if (!root) return;
  if (root.nodeType === Node.TEXT_NODE) {
    touched.add(root);
    apply.text(root);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  if (SKIP_TAGS.has(root.tagName) || root.hasAttribute('data-no-translate')) return;
  touched.add(root);
  apply.attributes(root);
  if (ATTRIBUTES_ONLY_TAGS.has(root.tagName)) return;
  Array.from(root.childNodes).forEach((child) => walk(child, apply));
};

const translateNow = { text: translateTextNode, attributes: translateAttributes };

export const I18nProvider = ({ children }) => {
  const [lang, setLangState] = useState(readStoredLang);

  const setLang = useCallback((next) => {
    setLangState(next === 'en' ? 'en' : 'ar');
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((current) => (current === 'ar' ? 'en' : 'ar'));
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = LANGUAGES[lang].dir;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      /* private mode, nothing to remember */
    }

    if (lang === 'ar') {
      touched.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) restoreTextNode(node);
        else restoreAttributes(node);
      });
      return undefined;
    }

    walk(document.body, translateNow);

    // React re-renders replace and add text as the user moves around the app,
    // so keep translating anything that appears while English is selected.
    const observer = new MutationObserver((records) => {
      records.forEach((record) => {
        if (record.type === 'characterData' || record.type === 'attributes') {
          walk(record.target, translateNow);
          return;
        }
        Array.from(record.addedNodes).forEach((node) => walk(node, translateNow));
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: TRANSLATED_ATTRIBUTES,
    });

    return () => observer.disconnect();
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      dir: LANGUAGES[lang].dir,
      isRtl: lang === 'ar',
      label: LANGUAGES[lang].label,
      setLang,
      toggleLang,
      t: translateValue,
    }),
    [lang, setLang, toggleLang]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useI18n = () => useContext(I18nContext);
export default I18nContext;
