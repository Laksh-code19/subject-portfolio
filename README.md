# Learning & Academic Portfolio

A comprehensive web application for tracking your educational journey across multiple learning domains.

## Features

### 📚 Subject Spotlight Portfolio
- Deep dive into your favorite subjects (History, Science, Math)
- Organize projects, notes, and discoveries
- Track progress per subject
- Categorize and tag content

### 📖 Book Review Collection
- Rate and review every book you read
- 5-star rating system
- Track reading progress with start/end dates
- Categorize by genre
- Personal summaries and reviews
- Reading statistics dashboard

### 🌍 Language Learning Journal
- Track vocabulary with translations and categories
- Practice sentences with context
- Log speaking recordings
- Monitor learning progress
- Support for multiple languages
- Practice tracking and statistics

### 🔢 Math Challenge Log
- Track puzzles solved and concepts mastered
- Monitor speed improvements over time
- Difficulty levels and time tracking
- Concept mastery system (1-10 scale)
- Progress statistics and analytics

## Technology Stack

- **Frontend**: React 18
- **Styling**: Tailwind CSS
- **Routing**: React Router
- **Icons**: Lucide React
- **Storage**: LocalStorage (client-side persistence)
- **Build Tool**: Create React App

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd subject-potfoli
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The build files will be in the `build` directory.

## Usage

### Adding Your First Content

1. **Subject Spotlight**: Click "Add Subject" to create a new subject area, then add projects, notes, and discoveries.

2. **Book Reviews**: Add books with ratings, summaries, and personal reviews. Track your reading journey.

3. **Language Learning**: Add languages you're learning, then track vocabulary, sentences, and recording progress.

4. **Math Challenges**: Log math problems, puzzles, and concepts. Monitor your improvement over time.

### Data Persistence

All data is automatically saved to your browser's local storage. Your information will persist between sessions as long as you use the same browser and don't clear local storage.

### Navigation

Use the navigation bar at the top to switch between different sections:
- **Home**: Overview dashboard
- **Subjects**: Subject Spotlight Portfolio
- **Books**: Book Review Collection
- **Language**: Language Learning Journal
- **Math**: Math Challenge Log

## Project Structure

```
src/
├── components/
│   ├── SubjectSpotlight.js      # Subject management component
│   ├── BookReviewCollection.js  # Book review system
│   ├── LanguageLearningJournal.js # Language tracking
│   └── MathChallengeLog.js      # Math challenges and concepts
├── App.js                       # Main application with routing
├── index.js                     # Application entry point
└── index.css                    # Global styles and Tailwind imports
```

## Features in Detail

### Subject Spotlight Portfolio
- Create multiple subjects (History, Science, Math)
- Add unlimited projects, notes, and discoveries per subject
- Rich text editing for content
- Subject categorization with visual indicators
- Progress tracking per subject

### Book Review Collection
- Comprehensive book information (title, author, genre, dates)
- 5-star rating system with visual feedback
- Personal summaries and reviews
- Reading statistics and insights
- Genre categorization
- Expandable review text

### Language Learning Journal
- Support for 12+ languages with flag indicators
- Vocabulary tracking with categories
- Sentence practice with context
- Recording log with duration tracking
- Progress statistics and practice counters
- Interactive practice buttons

### Math Challenge Log
- Challenge tracking with difficulty levels
- Time tracking and solving status
- Concept mastery system with visual progress bars
- Category-based organization
- Comprehensive statistics dashboard
- Practice tracking for concepts

## Customization

### Adding New Languages
To add more languages, update the `getLanguageFlag` function in `LanguageLearningJournal.js` and add options to the language select dropdown.

### Modifying Categories
Update the category options in the respective components to match your specific needs.

### Styling
The application uses Tailwind CSS. Modify `tailwind.config.js` for theme customization and `src/index.css` for global styles.

## Browser Support

This application supports all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Future Enhancements

- [ ] Cloud sync for data persistence
- [ ] Export data to PDF/CSV
- [ ] Dark mode support
- [ ] Mobile app version
- [ ] Collaborative features
- [ ] Advanced analytics and insights
- [ ] Gamification elements
- [ ] Integration with external APIs (Goodreads, etc.)

---

Happy Learning! 📚✨
