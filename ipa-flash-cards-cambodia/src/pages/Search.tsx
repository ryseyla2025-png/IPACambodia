import React, { useState } from 'react';
import { ipaData } from '../data/ipa-data';
import { Volume2, Search as SearchIcon } from 'lucide-react';
import { useAudio } from '../utils/audio';

export const Search: React.FC = () => {
  const [query, setQuery] = useState('');
  const { playWord, playSound } = useAudio();

  const results = query.trim() === '' ? [] : ipaData.filter(
    s => 
      s.symbol.includes(query) || 
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.examples.some(ex => ex.toLowerCase().includes(query.toLowerCase())) ||
      s.khmerHint.includes(query)
  );

  return (
    <div className="flex flex-col h-screen pb-24 bg-duo-gray">
      <div className="bg-white px-6 pt-12 pb-6 rounded-b-3xl shadow-sm sticky top-0 z-10 border-b-2 border-gray-200">
        <h1 className="text-3xl font-black text-duo-text mb-6">DICTIONARY</h1>
        
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
            <SearchIcon size={20} />
          </div>
          <input
            type="text"
            className="w-full bg-gray-100 border-2 border-transparent focus:border-duo-blue focus:bg-white text-duo-text rounded-2xl py-4 pl-12 pr-4 font-bold text-lg outline-none transition-all placeholder:text-gray-400 placeholder:font-bold"
            placeholder="Search word, symbol, Khmer..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6">
        {query.trim() === '' ? (
          <div className="flex flex-col items-center justify-center h-full text-center opacity-50 px-8">
            <div className="text-6xl mb-4">🔍</div>
            <p className="font-bold text-xl text-gray-500">Search for any English word or IPA symbol</p>
          </div>
        ) : results.length === 0 ? (
          <div className="text-center mt-12 text-gray-500 font-medium">No results found for "{query}"</div>
        ) : (
          <div className="flex flex-col gap-4">
            <p className="text-sm font-black text-gray-400 uppercase tracking-widest pl-2">Results ({results.length})</p>
            {results.map((item, idx) => (
              <div key={idx} className="bg-white p-5 rounded-2xl shadow-sm border-2 border-gray-200">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-4">
                    <div className="bg-duo-blue/10 text-duo-blue text-2xl font-black w-14 h-14 rounded-2xl flex items-center justify-center border-2 border-duo-blue/20">
                      {item.symbol}
                    </div>
                    <div>
                      <h3 className="font-black text-duo-text capitalize text-xl">{item.name}</h3>
                      <p className="text-duo-green font-bold text-sm tracking-wide">{item.khmerHint}</p>
                    </div>
                  </div>
                  <button onClick={() => playSound(item.audioQuery)} className="p-3 bg-gray-100 text-gray-400 rounded-2xl hover:bg-gray-200 hover:text-duo-blue active:scale-95 transition-all">
                    <Volume2 size={20} />
                  </button>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-xl border-2 border-gray-100">
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Example Words</p>
                  <div className="flex flex-wrap gap-2">
                    {item.examples.map((ex, i) => (
                      <button 
                        key={i}
                        onClick={() => playWord(ex)}
                        className="bg-white border-2 border-gray-200 border-b-4 px-4 py-2 rounded-xl text-sm font-black text-duo-text hover:border-duo-blue flex items-center gap-2 active:border-b-2 active:mt-0.5 transition-all"
                      >
                        {ex} <Volume2 size={16} className="text-gray-300" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
