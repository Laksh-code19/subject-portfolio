import React, { useState, useEffect } from 'react';
import { Plus, Star, Trash2, Edit, Save, X, BookOpen, Calendar } from 'lucide-react';

const BookReviewCollection = () => {
  const [books, setBooks] = useState([]);
  const [showAddBook, setShowAddBook] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
    rating: 5,
    summary: '',
    review: '',
    startDate: '',
    finishDate: '',
    genre: 'fiction'
  });

  useEffect(() => {
    const savedBooks = localStorage.getItem('bookReviews');
    if (savedBooks) {
      setBooks(JSON.parse(savedBooks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('bookReviews', JSON.stringify(books));
  }, [books]);

  const addBook = () => {
    if (newBook.title.trim() && newBook.author.trim()) {
      const book = {
        id: Date.now(),
        ...newBook,
        createdAt: new Date().toISOString()
      };
      setBooks([...books, book]);
      setNewBook({
        title: '',
        author: '',
        rating: 5,
        summary: '',
        review: '',
        startDate: '',
        finishDate: '',
        genre: 'fiction'
      });
      setShowAddBook(false);
    }
  };

  const updateBook = (bookId, updatedData) => {
    const updatedBooks = books.map(book =>
      book.id === bookId ? { ...book, ...updatedData } : book
    );
    setBooks(updatedBooks);
    setEditingBook(null);
  };

  const deleteBook = (bookId) => {
    setBooks(books.filter(book => book.id !== bookId));
  };

  const StarRating = ({ rating, onChange, readonly = false }) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => !readonly && onChange(star)}
            className={`transition-colors ${readonly ? 'cursor-default' : 'cursor-pointer hover:scale-110'}`}
            disabled={readonly}
          >
            <Star
              className={`w-5 h-5 ${
                star <= rating
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-gray-300'
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  const BookForm = ({ book, onSave, onCancel, isEditing = false }) => {
    const [formData, setFormData] = useState(book || newBook);

    const handleSubmit = (e) => {
      e.preventDefault();
      if (formData.title.trim() && formData.author.trim()) {
        onSave(formData);
      }
    };

    return (
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <h3 className="text-lg font-semibold mb-4">
          {isEditing ? 'Edit Book Review' : 'Add New Book Review'}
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
                Author *
              </label>
              <input
                type="text"
                required
                value={formData.author}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Genre
              </label>
              <select
                value={formData.genre}
                onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="fiction">Fiction</option>
                <option value="non-fiction">Non-Fiction</option>
                <option value="biography">Biography</option>
                <option value="science">Science</option>
                <option value="history">History</option>
                <option value="self-help">Self-Help</option>
                <option value="fantasy">Fantasy</option>
                <option value="mystery">Mystery</option>
                <option value="romance">Romance</option>
                <option value="thriller">Thriller</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Date
              </label>
              <input
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Finish Date
              </label>
              <input
                type="date"
                value={formData.finishDate}
                onChange={(e) => setFormData({ ...formData, finishDate: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Rating
            </label>
            <StarRating
              rating={formData.rating}
              onChange={(rating) => setFormData({ ...formData, rating })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Summary
            </label>
            <textarea
              value={formData.summary}
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
              placeholder="Brief summary of the book..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
              rows="3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Your Review
            </label>
            <textarea
              value={formData.review}
              onChange={(e) => setFormData({ ...formData, review: e.target.value })}
              placeholder="Your thoughts and opinions about the book..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
              rows="4"
            />
          </div>

          <div className="flex space-x-2">
            <button
              type="submit"
              className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition-colors"
            >
              {isEditing ? 'Update' : 'Add'} Book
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

  const BookCard = ({ book }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    const getGenreColor = (genre) => {
      const colors = {
        fiction: 'bg-purple-100 text-purple-800',
        'non-fiction': 'bg-blue-100 text-blue-800',
        biography: 'bg-green-100 text-green-800',
        science: 'bg-yellow-100 text-yellow-800',
        history: 'bg-amber-100 text-amber-800',
        'self-help': 'bg-pink-100 text-pink-800',
        fantasy: 'bg-indigo-100 text-indigo-800',
        mystery: 'bg-gray-100 text-gray-800',
        romance: 'bg-red-100 text-red-800',
        thriller: 'bg-orange-100 text-orange-800'
      };
      return colors[genre] || 'bg-gray-100 text-gray-800';
    };

    return (
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 card-hover">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-gray-900 mb-1">{book.title}</h3>
            <p className="text-gray-600 mb-2">by {book.author}</p>
            <div className="flex items-center space-x-3 mb-3">
              <span className={`inline-block px-2 py-1 rounded-full text-xs ${getGenreColor(book.genre)}`}>
                {book.genre}
              </span>
              <StarRating rating={book.rating} readonly />
            </div>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setEditingBook(book)}
              className="text-blue-600 hover:text-blue-700"
            >
              <Edit className="w-4 h-4" />
            </button>
            <button
              onClick={() => deleteBook(book.id)}
              className="text-red-600 hover:text-red-700"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {book.summary && (
          <div className="mb-3">
            <h4 className="font-semibold text-gray-800 mb-1">Summary</h4>
            <p className="text-gray-600 text-sm">{book.summary}</p>
          </div>
        )}

        {book.review && (
          <div className="mb-3">
            <h4 className="font-semibold text-gray-800 mb-1">Review</h4>
            <p className={`text-gray-600 text-sm ${isExpanded ? '' : 'line-clamp-3'}`}>
              {book.review}
            </p>
            {book.review.length > 200 && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-primary-600 hover:text-primary-700 text-sm mt-1"
              >
                {isExpanded ? 'Show less' : 'Show more'}
              </button>
            )}
          </div>
        )}

        {(book.startDate || book.finishDate) && (
          <div className="flex items-center space-x-4 text-xs text-gray-500 mt-3 pt-3 border-t border-gray-100">
            {book.startDate && (
              <div className="flex items-center space-x-1">
                <Calendar className="w-3 h-3" />
                <span>Started: {new Date(book.startDate).toLocaleDateString()}</span>
              </div>
            )}
            {book.finishDate && (
              <div className="flex items-center space-x-1">
                <Calendar className="w-3 h-3" />
                <span>Finished: {new Date(book.finishDate).toLocaleDateString()}</span>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Book Review Collection</h1>
        <button
          onClick={() => setShowAddBook(true)}
          className="flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Add Book</span>
        </button>
      </div>

      {showAddBook && (
        <BookForm
          book={newBook}
          onSave={(data) => {
            setNewBook(data);
            addBook();
          }}
          onCancel={() => {
            setShowAddBook(false);
            setNewBook({
              title: '',
              author: '',
              rating: 5,
              summary: '',
              review: '',
              startDate: '',
              finishDate: '',
              genre: 'fiction'
            });
          }}
        />
      )}

      {editingBook && (
        <BookForm
          book={editingBook}
          onSave={(data) => updateBook(editingBook.id, data)}
          onCancel={() => setEditingBook(null)}
          isEditing={true}
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.map(book => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>

      {books.length === 0 && !showAddBook && (
        <div className="bg-white p-12 rounded-lg shadow-md border border-gray-200 text-center">
          <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No Books Yet</h3>
          <p className="text-gray-500 mb-4">Start building your book review collection!</p>
          <button
            onClick={() => setShowAddBook(true)}
            className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
          >
            Add Your First Book
          </button>
        </div>
      )}

      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Reading Statistics</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600">{books.length}</div>
            <div className="text-sm text-gray-600">Total Books</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-500">
              {books.length > 0 ? (books.reduce((acc, book) => acc + book.rating, 0) / books.length).toFixed(1) : '0'}
            </div>
            <div className="text-sm text-gray-600">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {books.filter(book => book.rating === 5).length}
            </div>
            <div className="text-sm text-gray-600">5-Star Books</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              {new Set(books.map(book => book.genre)).size}
            </div>
            <div className="text-sm text-gray-600">Genres Read</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookReviewCollection;
