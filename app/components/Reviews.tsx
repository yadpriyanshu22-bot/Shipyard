
"use client";

import { useState } from "react";

type ReviewsProps = {
  productName: string;
};

export default function Reviews({ productName }: ReviewsProps) {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="reviews">
      <h2>Customer Reviews</h2>
      <p>What people think about {productName}</p>

      <div className="review-card">
        <strong>Alex</strong>
        <p>Great product! The quality is excellent.</p>
      </div>

      {showMore && (
        <div className="review-card">
          <strong>Jordan</strong>
          <p>Really useful and well designed.</p>
        </div>
      )}

      <button onClick={() => setShowMore(!showMore)}>
        {showMore ? "Show less" : "Show more reviews"}
      </button>
    </section>
  );
}
