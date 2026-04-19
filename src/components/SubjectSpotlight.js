import React, { useState, useEffect } from 'react';
import { Plus, BookOpen, Lightbulb, Trash2, Edit, Save, X, Calendar } from 'lucide-react';

const SubjectSpotlight = () => {
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [showAddSubject, setShowAddSubject] = useState(false);
  const [newSubject, setNewSubject] = useState({ name: '', category: 'history' });
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    const savedSubjects = localStorage.getItem('subjectSpotlight');
    if (savedSubjects) {
      setSubjects(JSON.parse(savedSubjects));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('subjectSpotlight', JSON.stringify(subjects));
  }, [subjects]);

  const addSubject = () => {
    if (newSubject.name.trim()) {
      const subject = {
        id: Date.now(),
        name: newSubject.name,
        category: newSubject.category,
        projects: [],
        notes: [],
        discoveries: [],
        createdAt: new Date().toISOString()
      };
      setSubjects([...subjects, subject]);
      setNewSubject({ name: '', category: 'history' });
      setShowAddSubject(false);
    }
  };

  const deleteSubject = (id) => {
    setSubjects(subjects.filter(s => s.id !== id));
    if (selectedSubject?.id === id) {
      setSelectedSubject(null);
    }
  };

  const addItem = (type, content) => {
    if (!selectedSubject || !content.trim()) return;
    
    const item = {
      id: Date.now(),
      content: content.trim(),
      createdAt: new Date().toISOString()
    };

    const updatedSubjects = subjects.map(subject => {
      if (subject.id === selectedSubject.id) {
        return {
          ...subject,
          [type]: [...subject[type], item]
        };
      }
      return subject;
    });

    setSubjects(updatedSubjects);
    setSelectedSubject({
      ...selectedSubject,
      [type]: [...selectedSubject[type], item]
    });
  };

  const deleteItem = (type, itemId) => {
    const updatedSubjects = subjects.map(subject => {
      if (subject.id === selectedSubject.id) {
        return {
          ...subject,
          [type]: subject[type].filter(item => item.id !== itemId)
        };
      }
      return subject;
    });

    setSubjects(updatedSubjects);
    setSelectedSubject({
      ...selectedSubject,
      [type]: selectedSubject[type].filter(item => item.id !== itemId)
    });
  };

  const updateItem = (type, itemId, newContent) => {
    const updatedSubjects = subjects.map(subject => {
      if (subject.id === selectedSubject.id) {
        return {
          ...subject,
          [type]: subject[type].map(item => 
            item.id === itemId ? { ...item, content: newContent } : item
          )
        };
      }
      return subject;
    });

    setSubjects(updatedSubjects);
    setSelectedSubject({
      ...selectedSubject,
      [type]: selectedSubject[type].map(item => 
        item.id === itemId ? { ...item, content: newContent } : item
      )
    });
    setEditingItem(null);
  };

  const getCategoryColor = (category) => {
    const colors = {
      history: 'bg-amber-100 text-amber-800',
      science: 'bg-blue-100 text-blue-800',
      math: 'bg-green-100 text-green-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  const getCategoryIcon = (category) => {
    const icons = {
      history: '📚',
      science: '🔬',
      math: '🔢'
    };
    return icons[category] || '📖';
  };

  return (
    <div className="space-y-8 fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gradient mb-2">Subject Spotlight Portfolio</h1>
          <p className="text-gray-600">Deep dive into your favorite subjects with projects and discoveries</p>
        </div>
        <button
          onClick={() => setShowAddSubject(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Subject</span>
        </button>
      </div>

      {showAddSubject && (
        <div className="glass-effect rounded-2xl p-8 slide-in">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6">Add New Subject</h3>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Subject name</label>
              <input
                type="text"
                placeholder="Enter subject name..."
                value={newSubject.name}
                onChange={(e) => setNewSubject({ ...newSubject, name: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={newSubject.category}
                onChange={(e) => setNewSubject({ ...newSubject, category: e.target.value })}
                className="select-field"
              >
                <option value="history">History</option>
                <option value="science">Science</option>
                <option value="math">Math</option>
              </select>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={addSubject}
                className="btn-primary"
              >
                Add Subject
              </button>
              <button
                onClick={() => setShowAddSubject(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Your Subjects</h2>
          <div className="space-y-3">
            {subjects.map(subject => (
              <div
                key={subject.id}
                className={`card card-hover cursor-pointer transition-all duration-200 ${
                  selectedSubject?.id === subject.id
                    ? 'ring-2 ring-indigo-500 bg-gradient-to-br from-indigo-50 to-purple-50'
                    : 'bg-white hover:bg-gray-50'
                }`}
                onClick={() => setSelectedSubject(subject)}
              >
                <div className="p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <span className="text-3xl">{getCategoryIcon(subject.category)}</span>
                        <h3 className="text-lg font-semibold text-gray-900">{subject.name}</h3>
                      </div>
                      <span className={`badge ${getCategoryColor(subject.category)}`}>
                        {subject.category}
                      </span>
                      <div className="mt-3 text-sm text-gray-500">
                        {subject.projects.length} projects • {subject.notes.length} notes • {subject.discoveries.length} discoveries
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteSubject(subject.id);
                      }}
                      className="text-red-400 hover:text-red-600 transition-colors p-1"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          {selectedSubject ? (
            <div className="space-y-8 slide-in">
              <div className="glass-effect rounded-2xl p-8">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-3xl font-bold text-gradient mb-3">{selectedSubject.name}</h2>
                    <span className={`badge ${getCategoryColor(selectedSubject.category)}`}>
                      {selectedSubject.category}
                    </span>
                  </div>
                  <div className="text-right text-sm text-gray-500">
                    <div>Created {new Date(selectedSubject.createdAt).toLocaleDateString()}</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="stats-card text-center">
                    <div className="text-3xl font-bold text-indigo-600 mb-2">{selectedSubject.projects.length}</div>
                    <div className="text-sm text-gray-600">Projects</div>
                  </div>
                  <div className="stats-card text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">{selectedSubject.notes.length}</div>
                    <div className="text-sm text-gray-600">Notes</div>
                  </div>
                  <div className="stats-card text-center">
                    <div className="text-3xl font-bold text-purple-600 mb-2">{selectedSubject.discoveries.length}</div>
                    <div className="text-sm text-gray-600">Discoveries</div>
                  </div>
                </div>
              </div>

              <ItemSection
                title="Projects"
                icon={<BookOpen className="w-5 h-5" />}
                items={selectedSubject.projects}
                onAdd={(content) => addItem('projects', content)}
                onDelete={(id) => deleteItem('projects', id)}
                onUpdate={(id, content) => updateItem('projects', id, content)}
                editingItem={editingItem}
                setEditingItem={setEditingItem}
              />

              <ItemSection
                title="Notes"
                icon={<Lightbulb className="w-5 h-5" />}
                items={selectedSubject.notes}
                onAdd={(content) => addItem('notes', content)}
                onDelete={(id) => deleteItem('notes', id)}
                onUpdate={(id, content) => updateItem('notes', id, content)}
                editingItem={editingItem}
                setEditingItem={setEditingItem}
              />

              <ItemSection
                title="Discoveries"
                icon={<Lightbulb className="w-5 h-5" />}
                items={selectedSubject.discoveries}
                onAdd={(content) => addItem('discoveries', content)}
                onDelete={(id) => deleteItem('discoveries', id)}
                onUpdate={(id, content) => updateItem('discoveries', id, content)}
                editingItem={editingItem}
                setEditingItem={setEditingItem}
              />
            </div>
          ) : (
            <div className="glass-effect rounded-2xl p-12 text-center">
              <BookOpen className="w-20 h-20 text-gray-300 mx-auto mb-6" />
              <h3 className="text-2xl font-semibold text-gray-600 mb-3">Select a Subject</h3>
              <p className="text-gray-500 max-w-md mx-auto">Choose a subject from the left to view and edit its details, add projects, notes, and discoveries</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ItemSection = ({ title, icon, items, onAdd, onDelete, onUpdate, editingItem, setEditingItem }) => {
  const [newItem, setNewItem] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAdd = () => {
    if (newItem.trim()) {
      onAdd(newItem);
      setNewItem('');
      setShowAddForm(false);
    }
  };

  return (
    <div className="glass-effect rounded-2xl overflow-hidden">
      <div className="card-header">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg">
              {icon}
            </div>
            <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
            <span className="badge bg-gray-100 text-gray-600">
              {items.length} {items.length === 1 ? 'item' : 'items'}
            </span>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="p-2 text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg transition-colors"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="card-body">
        {showAddForm && (
          <div className="mb-6 p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
            <textarea
              placeholder={`Add new ${title.toLowerCase()}...`}
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
              className="textarea-field"
              rows="3"
            />
            <div className="flex space-x-3 mt-3">
              <button
                onClick={handleAdd}
                className="btn-primary"
              >
                Add {title.slice(0, -1)}
              </button>
              <button
                onClick={() => {
                  setShowAddForm(false);
                  setNewItem('');
                }}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {items.map(item => (
            <div key={item.id} className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border border-gray-100">
              {editingItem?.id === item.id ? (
                <div className="space-y-4">
                  <textarea
                    value={editingItem.content}
                    onChange={(e) => setEditingItem({ ...editingItem, content: e.target.value })}
                    className="textarea-field"
                    rows="3"
                  />
                  <div className="flex space-x-2">
                    <button
                      onClick={() => onUpdate(item.id, editingItem.content)}
                      className="btn-success"
                    >
                      <Save className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setEditingItem(null)}
                      className="btn-danger"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{item.content}</p>
                    <div className="flex items-center space-x-3 mt-3 text-xs text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2 ml-4">
                    <button
                      onClick={() => setEditingItem(item)}
                      className="p-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(item.id)}
                      className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
          {items.length === 0 && (
            <div className="empty-state">
              <div className="empty-state-icon">
                <Lightbulb className="w-full h-full" />
              </div>
              <div className="empty-state-title">No {title.toLowerCase()} yet</div>
              <div className="empty-state-text">Add your first {title.slice(0, -1).toLowerCase()} to get started!</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SubjectSpotlight;
