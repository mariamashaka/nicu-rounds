// NICU Rounds App - Language Module
// Handles translation between English, Swahili and Russian

const Language = {
    current: 'en',
    order: ['en', 'sw', 'ru'],
    translations: {},

    // Initialize language system
    async init() {
        this.current = Storage.getLanguage() || 'en';
        await this.loadTranslations();
        this.applyTranslations();
        this.updateLanguageButton();
    },

    // Load translation files
    async loadTranslations() {
        try {
            for (const lang of this.order) {
                const response = await fetch(`languages/${lang}.json?v=14`);
                this.translations[lang] = this.flatten(await response.json());
            }
        } catch (error) {
            console.error('Failed to load translations:', error);
            // Fallback to basic translations
            this.translations = {
                en: { 'app.title': 'NICU Round' },
                sw: { 'app.title': 'NICU Round' }
            };
        }
    },

    // Turn { nav: { patients: 'x' } } into { 'nav.patients': 'x' }
    flatten(obj, prefix = '', out = {}) {
        for (const [key, value] of Object.entries(obj)) {
            const name = prefix ? `${prefix}.${key}` : key;
            if (value && typeof value === 'object') this.flatten(value, name, out);
            else out[name] = value;
        }
        return out;
    },

    // Get translated text
    t(key, vars = {}) {
        const text = this.translations[this.current]?.[key] || this.translations.en?.[key] || key;
        return text.replace(/\{(\w+)\}/g, (m, name) => (name in vars ? vars[name] : m));
    },

    // Switch language
    setLanguage(lang) {
        this.current = lang;
        Storage.setLanguage(lang);
        this.applyTranslations();
        this.updateLanguageButton();
        App.refresh();
    },

    // EN -> SW -> RU -> EN
    toggle() {
        this.setLanguage(this.order[(this.order.indexOf(this.current) + 1) % this.order.length]);
    },

    // Apply translations to all elements with data-translate attribute
    applyTranslations() {
        document.querySelectorAll('[data-translate]').forEach(element => {
            const key = element.getAttribute('data-translate');
            element.textContent = this.t(key);
        });
    },

    // Update language toggle button
    updateLanguageButton() {
        const langButton = document.getElementById('currentLang');
        if (langButton) {
            langButton.textContent = this.current.toUpperCase();
        }
    },

    // Get current language name
    getCurrentLanguageName() {
        return { en: 'English', sw: 'Kiswahili', ru: 'Русский' }[this.current];
    }
};

// Make Language available globally
window.Language = Language;
