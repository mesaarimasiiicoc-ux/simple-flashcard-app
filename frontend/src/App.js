import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [flashcards, setFlashcards] = useState([]);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [flipped, setFlipped] = useState({});
  const [message, setMessage] = useState('');

  // Load flashcards from database
  useEffect(() => {
    loadFlashcards();
  }, []);

  const loadFlashcards = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/flashcards');
      const data = await response.json();
      setFlashcards(data);
    } catch (error) {
      console.error('Error loading flashcards:', error);
      setMessage('❌ Cannot connect to server. Make sure the backend is running!');
    }
  };

  const addFlashcard = async (e) => {
    e.preventDefault();
    
    if (!question || !answer) {
      setMessage('❌ Please fill in both question and answer!');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/flashcards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, answer })
      });
      
      if (response.ok) {
        setMessage('✅ Flashcard added!');
        setQuestion('');
        setAnswer('');
        loadFlashcards();
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (error) {
      console.error('Error adding flashcard:', error);
      setMessage('❌ Failed to add flashcard');
    }
  };

  const deleteFlashcard = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/flashcards/${id}`, {
        method: 'DELETE'
      });
      setMessage('✅ Flashcard deleted!');
      loadFlashcards();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Error deleting flashcard:', error);
    }
  };

  const flipCard = (id) => {
    setFlipped(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="App">
      <header className="header">
        <h1>🎴 Simple Flashcard App</h1>
        <p>Study smarter, not harder!</p>
      </header>

      {message && <div className="message">{message}</div>}

      <div className="container">
        {/* Add Flashcard Form */}
        <div className="form-section">
          <h2>➕ Add New Flashcard</h2>
          <form onSubmit={addFlashcard}>
            <input
              type="text"
              placeholder="Question (e.g., What is React?)"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="input"
            />
            <textarea
              placeholder="Answer (e.g., A JavaScript library for building UIs)"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="textarea"
            />
            <button type="submit" className="btn-add">Add Flashcard</button>
          </form>
        </div>

        {/* Flashcards Display */}
        <div className="cards-section">
          <h2>📚 Your Flashcards ({flashcards.length})</h2>
          
          {flashcards.length === 0 ? (
            <p className="no-cards">No flashcards yet. Add one above! 👆</p>
          ) : (
            <div className="cards-grid">
              {flashcards.map((card) => (
                <div 
                  key={card.id} 
                  className={`flashcard ${flipped[card.id] ? 'flipped' : ''}`}
                  onClick={() => flipCard(card.id)}
                >
                  <div className="card-content">
                    {!flipped[card.id] ? (
                      <>
                        <div className="card-label">QUESTION</div>
                        <div className="card-text">{card.question}</div>
                        <div className="card-hint">👆 Click to flip</div>
                      </>
                    ) : (
                      <>
                        <div className="card-label">ANSWER</div>
                        <div className="card-text">{card.answer}</div>
                        <div className="card-hint">👆 Click to flip back</div>
                      </>
                    )}
                  </div>
                  <button
                    className="btn-delete"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteFlashcard(card.id);
                    }}
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
