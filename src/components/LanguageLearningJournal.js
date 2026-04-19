import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit, Save, X, Volume2, Mic, BookOpen, TrendingUp, Globe } from 'lucide-react';

const LanguageLearningJournal = () => {
  const [languages, setLanguages] = useState([]);
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const [showAddLanguage, setShowAddLanguage] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [newLanguage, setNewLanguage] = useState({ name: '', code: 'es' });
  const [showAddForms, setShowAddForms] = useState({
    vocabulary: false,
    sentence: false,
    recording: false
  });
  const [newItems, setNewItems] = useState({
    vocabulary: { word: '', translation: '', category: '' },
    sentence: { original: '', translation: '', context: '' },
    recording: { title: '', description: '', duration: '' }
  });

  useEffect(() => {
    const savedLanguages = localStorage.getItem('languageJournal');
    if (savedLanguages) {
      setLanguages(JSON.parse(savedLanguages));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('languageJournal', JSON.stringify(languages));
  }, [languages]);

  const addLanguage = () => {
    if (newLanguage.name.trim()) {
      const language = {
        id: Date.now(),
        name: newLanguage.name,
        code: newLanguage.code,
        vocabulary: [],
        sentences: [],
        recordings: [],
        progress: {
          wordsLearned: 0,
            sentencesPracticed: 0,
          recordingsMade: 0,
          studyStreak: 0,
          lastStudyDate: null
        },
        createdAt: new Date().toISOString()
      };
      setLanguages([...languages, language]);
      setNewLanguage({ name: '', code: 'es' });
      setShowAddLanguage(false);
    }
  };

  const deleteLanguage = (id) => {
    setLanguages(languages.filter(l => l.id !== id));
    if (selectedLanguage?.id === id) {
      setSelectedLanguage(null);
    }
  };

  const addItem = (type) => {
    if (!selectedLanguage) return;

    const item = {
      id: Date.now(),
      ...newItems[type],
      createdAt: new Date().toISOString(),
      practiced: 0
    };

    const updatedLanguages = languages.map(language => {
      if (language.id === selectedLanguage.id) {
        const updatedLanguage = {
          ...language,
          [type]: [...language[type], item]
        };
        
        // Update progress
        if (type === 'vocabulary') {
          updatedLanguage.progress.wordsLearned++;
        } else if (type === 'sentences') {
          updatedLanguage.progress.sentencesPracticed++;
        } else if (type === 'recordings') {
          updatedLanguage.progress.recordingsMade++;
        }
        
        return updatedLanguage;
      }
      return language;
    });

    setLanguages(updatedLanguages);
    setSelectedLanguage(updatedLanguages.find(l => l.id === selectedLanguage.id));
    
    // Reset form
    setNewItems({
      ...newItems,
      [type]: type === 'vocabulary' 
        ? { word: '', translation: '', category: '' }
        : type === 'sentence'
        ? { original: '', translation: '', context: '' }
        : { title: '', description: '', duration: '' }
    });
    setShowAddForms({ ...showAddForms, [type]: false });
  };

  const deleteItem = (type, itemId) => {
    const updatedLanguages = languages.map(language => {
      if (language.id === selectedLanguage.id) {
        const updatedLanguage = {
          ...language,
          [type]: language[type].filter(item => item.id !== itemId)
        };
        
        // Update progress
        if (type === 'vocabulary') {
          updatedLanguage.progress.wordsLearned = Math.max(0, updatedLanguage.progress.wordsLearned - 1);
        } else if (type === 'sentences') {
          updatedLanguage.progress.sentencesPracticed = Math.max(0, updatedLanguage.progress.sentencesPracticed - 1);
        } else if (type === 'recordings') {
          updatedLanguage.progress.recordingsMade = Math.max(0, updatedLanguage.progress.recordingsMade - 1);
        }
        
        return updatedLanguage;
      }
      return language;
    });

    setLanguages(updatedLanguages);
    setSelectedLanguage(updatedLanguages.find(l => l.id === selectedLanguage.id));
  };

  const practiceItem = (type, itemId) => {
    const updatedLanguages = languages.map(language => {
      if (language.id === selectedLanguage.id) {
        return {
          ...language,
          [type]: language[type].map(item =>
            item.id === itemId ? { ...item, practiced: item.practiced + 1 } : item
          )
        };
      }
      return language;
    });

    setLanguages(updatedLanguages);
    setSelectedLanguage(updatedLanguages.find(l => l.id === selectedLanguage.id));
  };

  const getLanguageFlag = (code) => {
    const flags = {
      es: '🇪🇸',
      fr: '🇫🇷',
      de: '🇩🇪',
      it: '🇮🇹',
      pt: '🇵🇹',
      ja: '🇯🇵',
      ko: '🇰🇷',
      zh: '🇨🇳',
      ru: '🇷🇺',
      ar: '🇸🇦',
      hi: '🇮🇳',
      en: '🇬🇧'
    };
    return flags[code] || '🌍';
  };

  const VocabularySection = () => (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center space-x-2">
          <BookOpen className="w-5 h-5" />
          <h3 className="text-lg font-semibold text-gray-900">Vocabulary</h3>
          <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
            {selectedLanguage.vocabulary.length} words
          </span>
        </div>
        <button
          onClick={() => setShowAddForms({ ...showAddForms, vocabulary: true })}
          className="text-primary-600 hover:text-primary-700"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {showAddForms.vocabulary && (
        <div className="mb-4 p-4 bg-gray-50 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input
              type="text"
              placeholder="Word"
              value={newItems.vocabulary.word}
              onChange={(e) => setNewItems({
                ...newItems,
                vocabulary: { ...newItems.vocabulary, word: e.target.value }
              })}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <input
              type="text"
              placeholder="Translation"
              value={newItems.vocabulary.translation}
              onChange={(e) => setNewItems({
                ...newItems,
                vocabulary: { ...newItems.vocabulary, translation: e.target.value }
              })}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <input
              type="text"
              placeholder="Category (e.g., nouns, verbs)"
              value={newItems.vocabulary.category}
              onChange={(e) => setNewItems({
                ...newItems,
                vocabulary: { ...newItems.vocabulary, category: e.target.value }
              })}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="flex space-x-2 mt-3">
            <button
              onClick={() => addItem('vocabulary')}
              className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition-colors text-sm"
            >
              Add Word
            </button>
            <button
              onClick={() => setShowAddForms({ ...showAddForms, vocabulary: false })}
              className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {selectedLanguage.vocabulary.map(item => (
          <div key={item.id} className="p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-start mb-2">
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">{item.word}</h4>
                <p className="text-gray-600">{item.translation}</p>
                {item.category && (
                  <span className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs mt-1">
                    {item.category}
                  </span>
                )}
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => practiceItem('vocabulary', item.id)}
                  className="text-green-600 hover:text-green-700"
                  title="Practice"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deleteItem('vocabulary', item.id)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="text-xs text-gray-500">
              Practiced {item.practiced} times • {new Date(item.createdAt).toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const SentencesSection = () => (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center space-x-2">
          <Globe className="w-5 h-5" />
          <h3 className="text-lg font-semibold text-gray-900">Sentences</h3>
          <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
            {selectedLanguage.sentences.length} sentences
          </span>
        </div>
        <button
          onClick={() => setShowAddForms({ ...showAddForms, sentence: true })}
          className="text-primary-600 hover:text-primary-700"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {showAddForms.sentence && (
        <div className="mb-4 p-4 bg-gray-50 rounded-lg">
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Original sentence"
              value={newItems.sentence.original}
              onChange={(e) => setNewItems({
                ...newItems,
                sentence: { ...newItems.sentence, original: e.target.value }
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <input
              type="text"
              placeholder="Translation"
              value={newItems.sentence.translation}
              onChange={(e) => setNewItems({
                ...newItems,
                sentence: { ...newItems.sentence, translation: e.target.value }
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <textarea
              placeholder="Context or notes"
              value={newItems.sentence.context}
              onChange={(e) => setNewItems({
                ...newItems,
                sentence: { ...newItems.sentence, context: e.target.value }
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
              rows="2"
            />
          </div>
          <div className="flex space-x-2 mt-3">
            <button
              onClick={() => addItem('sentence')}
              className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition-colors text-sm"
            >
              Add Sentence
            </button>
            <button
              onClick={() => setShowAddForms({ ...showAddForms, sentence: false })}
              className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {selectedLanguage.sentences.map(item => (
          <div key={item.id} className="p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-start mb-2">
              <div className="flex-1">
                <p className="font-medium text-gray-900 mb-1">{item.original}</p>
                <p className="text-gray-600 mb-2">{item.translation}</p>
                {item.context && (
                  <p className="text-sm text-gray-500 italic">{item.context}</p>
                )}
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => practiceItem('sentences', item.id)}
                  className="text-green-600 hover:text-green-700"
                  title="Practice"
                >
                  <Mic className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deleteItem('sentences', item.id)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="text-xs text-gray-500">
              Practiced {item.practiced} times • {new Date(item.createdAt).toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const RecordingsSection = () => (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center space-x-2">
          <Mic className="w-5 h-5" />
          <h3 className="text-lg font-semibold text-gray-900">Recordings</h3>
          <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
            {selectedLanguage.recordings.length} recordings
          </span>
        </div>
        <button
          onClick={() => setShowAddForms({ ...showAddForms, recording: true })}
          className="text-primary-600 hover:text-primary-700"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {showAddForms.recording && (
        <div className="mb-4 p-4 bg-gray-50 rounded-lg">
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Recording title"
              value={newItems.recording.title}
              onChange={(e) => setNewItems({
                ...newItems,
                recording: { ...newItems.recording, title: e.target.value }
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <textarea
              placeholder="Description or transcript"
              value={newItems.recording.description}
              onChange={(e) => setNewItems({
                ...newItems,
                recording: { ...newItems.recording, description: e.target.value }
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
              rows="3"
            />
            <input
              type="text"
              placeholder="Duration (e.g., 2:30)"
              value={newItems.recording.duration}
              onChange={(e) => setNewItems({
                ...newItems,
                recording: { ...newItems.recording, duration: e.target.value }
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="flex space-x-2 mt-3">
            <button
              onClick={() => addItem('recording')}
              className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition-colors text-sm"
            >
              Add Recording
            </button>
            <button
              onClick={() => setShowAddForms({ ...showAddForms, recording: false })}
              className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {selectedLanguage.recordings.map(item => (
          <div key={item.id} className="p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-start mb-2">
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                {item.description && (
                  <p className="text-gray-600 text-sm mb-2">{item.description}</p>
                )}
                {item.duration && (
                  <span className="inline-block bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs">
                    {item.duration}
                  </span>
                )}
              </div>
              <div className="flex space-x-2">
                <button
                  className="text-blue-600 hover:text-blue-700"
                  title="Play recording"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deleteItem('recordings', item.id)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="text-xs text-gray-500">
              {new Date(item.createdAt).toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Language Learning Journal</h1>
        <button
          onClick={() => setShowAddLanguage(true)}
          className="flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Add Language</span>
        </button>
      </div>

      {showAddLanguage && (
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <h3 className="text-lg font-semibold mb-4">Add New Language</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Language name"
              value={newLanguage.name}
              onChange={(e) => setNewLanguage({ ...newLanguage, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <select
              value={newLanguage.code}
              onChange={(e) => setNewLanguage({ ...newLanguage, code: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
              <option value="it">Italian</option>
              <option value="pt">Portuguese</option>
              <option value="ja">Japanese</option>
              <option value="ko">Korean</option>
              <option value="zh">Chinese</option>
              <option value="ru">Russian</option>
              <option value="ar">Arabic</option>
              <option value="hi">Hindi</option>
              <option value="en">English</option>
            </select>
          </div>
          <div className="flex space-x-2 mt-4">
            <button
              onClick={addLanguage}
              className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition-colors"
            >
              Add Language
            </button>
            <button
              onClick={() => setShowAddLanguage(false)}
              className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <h2 className="text-xl font-semibold mb-4">Your Languages</h2>
          <div className="space-y-2">
            {languages.map(language => (
              <div
                key={language.id}
                className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                  selectedLanguage?.id === language.id
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
                onClick={() => setSelectedLanguage(language)}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-2xl">{getLanguageFlag(language.code)}</span>
                      <h3 className="font-semibold text-gray-900">{language.name}</h3>
                    </div>
                    <div className="text-xs text-gray-600 space-y-1">
                      <div>📚 {language.progress.wordsLearned} words</div>
                      <div>💬 {language.progress.sentencesPracticed} sentences</div>
                      <div>🎙️ {language.progress.recordingsMade} recordings</div>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteLanguage(language.id);
                    }}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3">
          {selectedLanguage ? (
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl">{getLanguageFlag(selectedLanguage.code)}</span>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">{selectedLanguage.name}</h2>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span>Started: {new Date(selectedLanguage.createdAt).toLocaleDateString()}</span>
                        <span className="flex items-center space-x-1">
                          <TrendingUp className="w-4 h-4" />
                          <span>Active learning</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg text-center">
                    <div className="text-2xl font-bold text-blue-600">{selectedLanguage.progress.wordsLearned}</div>
                    <div className="text-sm text-gray-600">Words Learned</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg text-center">
                    <div className="text-2xl font-bold text-green-600">{selectedLanguage.progress.sentencesPracticed}</div>
                    <div className="text-sm text-gray-600">Sentences Practiced</div>
                  </div>
                  <div className="bg-purple-50 p-3 rounded-lg text-center">
                    <div className="text-2xl font-bold text-purple-600">{selectedLanguage.progress.recordingsMade}</div>
                    <div className="text-sm text-gray-600">Recordings Made</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg text-center">
                    <div className="text-2xl font-bold text-orange-600">
                      {selectedLanguage.vocabulary.reduce((acc, item) => acc + item.practiced, 0)}
                    </div>
                    <div className="text-sm text-gray-600">Total Practice</div>
                  </div>
                </div>
              </div>

              <VocabularySection />
              <SentencesSection />
              <RecordingsSection />
            </div>
          ) : (
            <div className="bg-white p-12 rounded-lg shadow-md border border-gray-200 text-center">
              <Globe className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">Select a Language</h3>
              <p className="text-gray-500">Choose a language from the left to start tracking your progress</p>
            </div>
          )}
        </div>
      </div>

      {languages.length === 0 && !showAddLanguage && (
        <div className="bg-white p-12 rounded-lg shadow-md border border-gray-200 text-center">
          <Globe className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Start Your Language Journey</h3>
          <p className="text-gray-500 mb-4">Add your first language to begin tracking your learning progress</p>
          <button
            onClick={() => setShowAddLanguage(true)}
            className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
          >
            Add Your First Language
          </button>
        </div>
      )}
    </div>
  );
};

export default LanguageLearningJournal;
