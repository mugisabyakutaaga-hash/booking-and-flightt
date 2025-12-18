
import React, { useState } from 'react';

const LanguageSwitcher: React.FC = () => {
  const [lang, setLang] = useState('EN');
  const langs = ['EN', 'SW', 'LG'];

  return (
    <div className="flex bg-gray-100 rounded-lg p-1 border border-gray-200">
      {langs.map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`px-2 py-1 text-[10px] font-bold rounded-md transition-all ${
            lang === l ? 'bg-white text-[#C8102E] shadow-sm' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
