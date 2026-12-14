import { useState } from 'react';
import PropTypes from 'prop-types';
import Button from 'react-bootstrap/Button';

export default function LikeButton({ initialCount = 0 }) {
  const [count, setCount] = useState(initialCount);
  const [liked, setLiked] = useState(false);

  function handleClick() {
    setCount(count + 1);
    setLiked(true);
  }

  return (
    <Button
      variant="outline-primary"
      size="sm"
      active={liked}
      className="rounded-pill px-3 d-inline-flex align-items-center gap-1"
      onClick={handleClick}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"
        fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
        <path d="M12 20.5s-7.5-4.6-9.3-9.2C1.5 8 3.4 4.5 6.9 4.5c2.1 0 3.6 1.2 5.1 3 1.5-1.8 3-3 5.1-3 3.5 0 5.4 3.5 4.2 6.8-1.8 4.6-9.3 9.2-9.3 9.2z" />
      </svg>
      {count}
    </Button>
  );
}

LikeButton.propTypes = {
  initialCount: PropTypes.number,
};
