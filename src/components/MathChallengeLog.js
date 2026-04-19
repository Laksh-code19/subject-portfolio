import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit, Save, X, Calculator, Clock, TrendingUp, Award, Target, Calendar } from 'lucide-react';

const MathChallengeLog = () => {
  const [challenges, setChallenges] = useState([]);
  const [concepts, setConcepts] = useState([]);
  const [showAddChallenge, setShowAddChallenge] = useState(false);
  const [showAddConcept, setShowAddConcept] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [newChallenge, setNewChallenge] = useState({
    title: '',
    type: 'puzzle',
    difficulty: 'medium',
    timeSpent: '',
    solved: false,
    notes: '',
    date: new Date().toISOString().split('T')[0]
  });
  const [newConcept, setNewConcept] = useState({
    name: '',
    category: 'algebra',
    masteryLevel: 1,
    description: '',
    resources: '',
    practiced: 0
  });

  useEffect(() => {
    const savedChallenges = localStorage.getItem('mathChallenges');
    const savedConcepts = localStorage.getItem('mathConcepts');
    if (savedChallenges) {
      setChallenges(JSON.parse(savedChallenges));
    }
    if (savedConcepts) {
      setConcepts(JSON.parse(savedConcepts));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('mathChallenges', JSON.stringify(challenges));
  }, [challenges]);

  useEffect(() => {
    localStorage.setItem('mathConcepts', JSON.stringify(concepts));
  }, [concepts]);

  const addChallenge = () => {
    if (newChallenge.title.trim()) {
      const challenge = {
        id: Date.now(),
        ...newChallenge,
        timeSpent: parseInt(newChallenge.timeSpent) || 0,
        createdAt: new Date().toISOString()
      };
      setChallenges([...challenges, challenge]);
      setNewChallenge({
        title: '',
        type: 'puzzle',
        difficulty: 'medium',
        timeSpent: '',
        solved: false,
        notes: '',
        date: new Date().toISOString().split('T')[0]
      });
      setShowAddChallenge(false);
    }
  };

  const addConcept = () => {
    if (newConcept.name.trim()) {
      const concept = {
        id: Date.now(),
        ...newConcept,
        createdAt: new Date().toISOString()
      };
      setConcepts([...concepts, concept]);
      setNewConcept({
        name: '',
        category: 'algebra',
        masteryLevel: 1,
        description: '',
        resources: '',
        practiced: 0
      });
      setShowAddConcept(false);
    }
  };

  const updateChallenge = (challengeId, updatedData) => {
    const updatedChallenges = challenges.map(challenge =>
      challenge.id === challengeId ? { ...challenge, ...updatedData } : challenge
    );
    setChallenges(updatedChallenges);
    setEditingItem(null);
  };

  const updateConcept = (conceptId, updatedData) => {
    const updatedConcepts = concepts.map(concept =>
      concept.id === conceptId ? { ...concept, ...updatedData } : concept
    );
    setConcepts(updatedConcepts);
    setEditingItem(null);
  };

  const deleteChallenge = (challengeId) => {
    setChallenges(challenges.filter(challenge => challenge.id !== challengeId));
  };

  const deleteConcept = (conceptId) => {
    setConcepts(concepts.filter(concept => concept.id !== conceptId));
  };

  const practiceConcept = (conceptId) => {
    const updatedConcepts = concepts.map(concept =>
      concept.id === conceptId 
        ? { ...concept, practiced: concept.practiced + 1 }
        : concept
    );
    setConcepts(updatedConcepts);
  };

  const getDifficultyColor = (difficulty) => {
    const colors = {
      easy: 'bg-green-100 text-green-800',
      medium: 'bg-yellow-100 text-yellow-800',
      hard: 'bg-red-100 text-red-800'
    };
    return colors[difficulty] || 'bg-gray-100 text-gray-800';
  };

  const getTypeColor = (type) => {
    const colors = {
      puzzle: 'bg-purple-100 text-purple-800',
      problem: 'bg-blue-100 text-blue-800',
      competition: 'bg-orange-100 text-orange-800',
      exercise: 'bg-gray-100 text-gray-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  const getCategoryColor = (category) => {
    const colors = {
      algebra: 'bg-indigo-100 text-indigo-800',
      geometry: 'bg-pink-100 text-pink-800',
      calculus: 'bg-cyan-100 text-cyan-800',
      statistics: 'bg-teal-100 text-teal-800',
      trigonometry: 'bg-amber-100 text-amber-800',
      'number theory': 'bg-emerald-100 text-emerald-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  const getMasteryColor = (level) => {
    if (level <= 2) return 'bg-red-500';
    if (level <= 4) return 'bg-yellow-500';
    if (level <= 7) return 'bg-blue-500';
    return 'bg-green-500';
  };

  const getStatistics = () => {
    const solvedCount = challenges.filter(c => c.solved).length;
    const totalTime = challenges.reduce((acc, c) => acc + c.timeSpent, 0);
    const avgTime = solvedCount > 0 ? Math.round(totalTime / solvedCount) : 0;
    const masteredConcepts = concepts.filter(c => c.masteryLevel >= 7).length;
    
    return {
      totalChallenges: challenges.length,
      solvedCount,
      totalTime,
      avgTime,
      masteredConcepts,
      totalConcepts: concepts.length
    };
  };

  const ChallengeForm = ({ challenge, onSave, onCancel, isEditing = false }) => {
    const [formData, setFormData] = useState(challenge || newChallenge);

    const handleSubmit = (e) => {
      e.preventDefault();
      if (formData.title.trim()) {
        onSave(formData);
      }
    };

    return (
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <h3 className="text-lg font-semibold mb-4">
          {isEditing ? 'Edit Challenge' : 'Add New Challenge'}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Title *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Type
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="puzzle">Puzzle</option>
                <option value="problem">Problem</option>
                <option value="competition">Competition</option>
                <option value="exercise">Exercise</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Difficulty
              </label>
              <select
                value={formData.difficulty}
                onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Time Spent (minutes)
              </label>
              <input
                type="number"
                value={formData.timeSpent}
                onChange={(e) => setFormData({ ...formData, timeSpent: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="solved"
              checked={formData.solved}
              onChange={(e) => setFormData({ ...formData, solved: e.target.checked })}
              className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
            />
            <label htmlFor="solved" className="text-sm font-medium text-gray-700">
              Solved
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notes
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Your approach, difficulties, insights..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
              rows="4"
            />
          </div>

          <div className="flex space-x-2">
            <button
              type="submit"
              className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition-colors"
            >
              {isEditing ? 'Update' : 'Add'} Challenge
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  };

  const ConceptForm = ({ concept, onSave, onCancel, isEditing = false }) => {
    const [formData, setFormData] = useState(concept || newConcept);

    const handleSubmit = (e) => {
      e.preventDefault();
      if (formData.name.trim()) {
        onSave(formData);
      }
    };

    return (
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <h3 className="text-lg font-semibold mb-4">
          {isEditing ? 'Edit Concept' : 'Add New Concept'}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Concept Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="algebra">Algebra</option>
                <option value="geometry">Geometry</option>
                <option value="calculus">Calculus</option>
                <option value="statistics">Statistics</option>
                <option value="trigonometry">Trigonometry</option>
                <option value="number theory">Number Theory</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mastery Level (1-10)
            </label>
            <div className="flex items-center space-x-3">
              <input
                type="range"
                min="1"
                max="10"
                value={formData.masteryLevel}
                onChange={(e) => setFormData({ ...formData, masteryLevel: parseInt(e.target.value) })}
                className="flex-1"
              />
              <span className="w-12 text-center font-semibold">{formData.masteryLevel}</span>
              <div className={`w-4 h-4 rounded-full ${getMasteryColor(formData.masteryLevel)}`}></div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Explain the concept in your own words..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
              rows="3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Resources & Links
            </label>
            <textarea
              value={formData.resources}
              onChange={(e) => setFormData({ ...formData, resources: e.target.value })}
              placeholder="Helpful websites, videos, books..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
              rows="2"
            />
          </div>

          <div className="flex space-x-2">
            <button
              type="submit"
              className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition-colors"
            >
              {isEditing ? 'Update' : 'Add'} Concept
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  };

  const stats = getStatistics();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Math Challenge Log</h1>
        <div className="flex space-x-2">
          <button
            onClick={() => setShowAddConcept(true)}
            className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            <Target className="w-5 h-5" />
            <span>Add Concept</span>
          </button>
          <button
            onClick={() => setShowAddChallenge(true)}
            className="flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
          >
            <Calculator className="w-5 h-5" />
            <span>Add Challenge</span>
          </button>
        </div>
      </div>

      {/* Statistics Dashboard */}
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Progress</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600">{stats.totalChallenges}</div>
            <div className="text-sm text-gray-600">Total Challenges</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{stats.solvedCount}</div>
            <div className="text-sm text-gray-600">Solved</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{stats.totalTime}</div>
            <div className="text-sm text-gray-600">Total Minutes</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">{stats.avgTime}</div>
            <div className="text-sm text-gray-600">Avg Time/Challenge</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">{stats.totalConcepts}</div>
            <div className="text-sm text-gray-600">Concepts Tracked</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-600">{stats.masteredConcepts}</div>
            <div className="text-sm text-gray-600">Mastered</div>
          </div>
        </div>
      </div>

      {/* Add Challenge Form */}
      {showAddChallenge && (
        <ChallengeForm
          challenge={newChallenge}
          onSave={(data) => {
            setNewChallenge(data);
            addChallenge();
          }}
          onCancel={() => {
            setShowAddChallenge(false);
            setNewChallenge({
              title: '',
              type: 'puzzle',
              difficulty: 'medium',
              timeSpent: '',
              solved: false,
              notes: '',
              date: new Date().toISOString().split('T')[0]
            });
          }}
        />
      )}

      {/* Add Concept Form */}
      {showAddConcept && (
        <ConceptForm
          concept={newConcept}
          onSave={(data) => {
            setNewConcept(data);
            addConcept();
          }}
          onCancel={() => {
            setShowAddConcept(false);
            setNewConcept({
              name: '',
              category: 'algebra',
              masteryLevel: 1,
              description: '',
              resources: '',
              practiced: 0
            });
          }}
        />
      )}

      {/* Editing Forms */}
      {editingItem?.type === 'challenge' && (
        <ChallengeForm
          challenge={editingItem.data}
          onSave={(data) => updateChallenge(editingItem.data.id, data)}
          onCancel={() => setEditingItem(null)}
          isEditing={true}
        />
      )}

      {editingItem?.type === 'concept' && (
        <ConceptForm
          concept={editingItem.data}
          onSave={(data) => updateConcept(editingItem.data.id, data)}
          onCancel={() => setEditingItem(null)}
          isEditing={true}
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Challenges */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">Recent Challenges</h2>
          <div className="space-y-3">
            {challenges.slice(-10).reverse().map(challenge => (
              <div key={challenge.id} className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{challenge.title}</h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`inline-block px-2 py-1 rounded text-xs ${getTypeColor(challenge.type)}`}>
                        {challenge.type}
                      </span>
                      <span className={`inline-block px-2 py-1 rounded text-xs ${getDifficultyColor(challenge.difficulty)}`}>
                        {challenge.difficulty}
                      </span>
                      {challenge.solved && (
                        <span className="inline-block px-2 py-1 rounded text-xs bg-green-100 text-green-800">
                          ✓ Solved
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setEditingItem({ type: 'challenge', data: challenge })}
                      className="text-blue-600 hover:text-blue-700"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteChallenge(challenge.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(challenge.date).toLocaleDateString()}</span>
                  </div>
                  {challenge.timeSpent > 0 && (
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{challenge.timeSpent} min</span>
                    </div>
                  )}
                </div>
                
                {challenge.notes && (
                  <p className="text-gray-600 text-sm">{challenge.notes}</p>
                )}
              </div>
            ))}
            {challenges.length === 0 && (
              <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200 text-center">
                <Calculator className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500">No challenges yet. Add your first math challenge!</p>
              </div>
            )}
          </div>
        </div>

        {/* Concepts Mastery */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">Concepts Mastery</h2>
          <div className="space-y-3">
            {concepts.map(concept => (
              <div key={concept.id} className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{concept.name}</h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`inline-block px-2 py-1 rounded text-xs ${getCategoryColor(concept.category)}`}>
                        {concept.category}
                      </span>
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center space-x-1">
                          <span className="text-xs text-gray-600">Mastery:</span>
                          <div className="flex space-x-1">
                            {[...Array(10)].map((_, i) => (
                              <div
                                key={i}
                                className={`w-2 h-2 rounded-full ${
                                  i < concept.masteryLevel ? getMasteryColor(concept.masteryLevel) : 'bg-gray-300'
                                }`}
                              ></div>
                            ))}
                          </div>
                          <span className="text-xs font-semibold">{concept.masteryLevel}/10</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => practiceConcept(concept.id)}
                      className="text-green-600 hover:text-green-700"
                      title="Practice"
                    >
                      <TrendingUp className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setEditingItem({ type: 'concept', data: concept })}
                      className="text-blue-600 hover:text-blue-700"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteConcept(concept.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                {concept.description && (
                  <p className="text-gray-600 text-sm mb-2">{concept.description}</p>
                )}
                
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>Practiced {concept.practiced} times</span>
                  {concept.masteryLevel >= 7 && (
                    <span className="flex items-center space-x-1 text-green-600">
                      <Award className="w-3 h-3" />
                      <span>Mastered</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
            {concepts.length === 0 && (
              <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200 text-center">
                <Target className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500">No concepts tracked yet. Add your first math concept!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MathChallengeLog;
