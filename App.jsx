import React from 'react';
import './App.css';

import FunctionalBookInfo from './BookInfo.jsx';
import ClassBasedBookInfo from './BookInfoClass.jsx';

function App() {
    const bookData = {
        title: 'Title',
        author: 'Author',
        genre: 'Genre',
        pages: 480,
        reviews: [
            'VEEEERYYYYYY BIG REVIEW'
        ]
    };

    return (
        <div className="App">
            <header className="App-header">
                {}
                <FunctionalBookInfo
                    title={bookData.title}
                    author={bookData.author}
                    genre={bookData.genre}
                    pages={bookData.pages}
                    reviews={bookData.reviews}
                />

                {}
                <hr style={{ width: '80%', margin: '50px 0' }} />

                {}
                <ClassBasedBookInfo
                    title={bookData.title}
                    author={bookData.author}
                    genre={bookData.genre}
                    pages={bookData.pages}
                    reviews={bookData.reviews}
                />
            </header>
        </div>
    );
}

export default App;
