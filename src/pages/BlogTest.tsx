import React from 'react';
// @ts-ignore
import HTMLFlipBook from 'react-pageflip';

export default function BlogTest() {
  return (
    <HTMLFlipBook width={400} height={600}>
      <div className="page">1</div>
      <div className="page">2</div>
    </HTMLFlipBook>
  );
}
