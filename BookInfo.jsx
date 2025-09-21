import React from 'react';

const FunctionalBookInfo = ({ title, author, genre, pages, reviews }) => {
    return (
        <div className="book-card">
            <h1 className="book-title">{title}</h1>
            <div className="book-meta">
                <div><strong>Author:</strong> {author}</div>
                <span className="separator">|</span>
                <div><strong>Genre:</strong> {genre}</div>
                <span className="separator">|</span>
                <div><strong>Pages:</strong> {pages}</div>
            </div>

            <h2 className="reviews-title">Reviews:</h2>
            <div>
                {reviews.map((review, index) => (
                    <div key={index} className="review-item">
                        <p>"{review}"</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FunctionalBookInfo;