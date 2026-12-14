import PropTypes from 'prop-types';
import Badge from 'react-bootstrap/Badge';
import Card from 'react-bootstrap/Card';
import Avatar from '../Avatar/Avatar.jsx';
import LikeButton from '../LikeButton/LikeButton.jsx';

export default function ArticleCard({ title, author, date, previewText, imageUrl, tags = [], likes = 0 }) {
  return (
    <Card className="h-100 shadow-sm">
      <Card.Img variant="top" src={imageUrl} />
      <Card.Body className="d-flex flex-column gap-2">
        <div className="d-flex gap-1">
          {tags.map((tag) => (
            <Badge key={tag} pill bg="light" text="secondary" className="fw-normal border">
              {tag}
            </Badge>
          ))}
        </div>
        <Card.Title as="h3" className="fs-5 mb-0">{title}</Card.Title>
        <Card.Text className="text-secondary">{previewText}</Card.Text>
        <div className="d-flex align-items-center gap-2 mt-auto small">
          <Avatar size={28} />
          <span className="fw-semibold">{author}</span>
          <span className="text-secondary">· {date}</span>
        </div>
      </Card.Body>
      <Card.Footer className="bg-transparent border-0 pb-3">
        <LikeButton initialCount={likes} />
      </Card.Footer>
    </Card>
  );
}

ArticleCard.propTypes = {
  title: PropTypes.string.isRequired,
  author: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
  previewText: PropTypes.string.isRequired,
  imageUrl: PropTypes.string.isRequired,
  tags: PropTypes.arrayOf(PropTypes.string),
  likes: PropTypes.number,
};
