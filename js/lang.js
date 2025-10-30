document.addEventListener('DOMContentLoaded', () => {
    const langButtons = document.querySelectorAll('.lang-option');

    // Translation dictionary (English → Urdu)
    const translations = {
        "Truck Art Designer": "ٹرک آرٹ ڈیزائنر",
        "Home": "صفحہ اول",
        "Design Tool": "ڈیزائن ٹول",
        "Gallery": "گیلری",
        "About": "تعارف",
        "Contact": "رابطہ کریں",
        "Explore stunning designs created with passion and culture.": "جذبے اور ثقافت سے بنائے گئے شاندار ڈیزائن دریافت کریں۔",
        "Truck Art Gallery": "ٹرک آرٹ گیلری",
        "All": "تمام",
        "Traditional": "روایتی",
        "Modern": "جدید",
        "User Creations": "صارف کے ڈیزائن",
        "Reset Design": "ڈیزائن ری سیٹ کریں",
        "Save Design": "ڈیزائن محفوظ کریں",
        "Delete Sticker": "اسٹیکر حذف کریں"
    };
    
    function switchLanguage(lang) {
        document.querySelectorAll('*').forEach(el => {
            if (el.childNodes.length === 1 && el.childNodes[0].nodeType === 3) {
                const text = el.textContent.trim();
                if (lang === 'ur' && translations[text]) {
                    el.textContent = translations[text];
                    el.style.direction = 'rtl';
                    el.style.textAlign = 'right';
                    document.body.style.fontFamily = "'Noto Nastaliq Urdu', serif";
                }
                else if (lang === 'en' && Object.values(translations).includes(text)) {
                    const eng = Object.keys(translations).find(key => translations[key] === text);
                    el.textContent = eng;
                    el.style.direction = 'ltr';
                    el.style.textAlign = '';
                    document.body.style.fontFamily = "'Poppins', sans-serif";
                }
            }
        });
    }
    
    langButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const lang = e.target.dataset.lang;
            localStorage.setItem('language', lang);
            switchLanguage(lang);
        });
    });
    
    const savedLang = localStorage.getItem('language') || 'en';
    switchLanguage(savedLang);
});