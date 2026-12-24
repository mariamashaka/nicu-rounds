// NICU Rounds App - Language Module
// Handles translation between English and Swahili

const Language = {
    current: 'en',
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
            const enResponse = await fetch('languages/en.json?v=3');
            const swResponse = await fetch('languages/sw.json?v=3');
            
            this.translations.en = this.flatten(await enResponse.json());
            this.translations.sw = this.flatten(await swResponse.json());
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
    t(key) {
        const translation = this.translations[this.current]?.[key];
        return translation || key;
    },

    // Switch language
    setLanguage(lang) {
        this.current = lang;
        Storage.setLanguage(lang);
        this.applyTranslations();
        this.updateLanguageButton();
    },

    // Toggle between English and Swahili
    toggle() {
        const newLang = this.current === 'en' ? 'sw' : 'en';
        this.setLanguage(newLang);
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
        return this.current === 'en' ? 'English' : 'Kiswahili';
    }
};

// Make Language available globally
window.Language = Language;
