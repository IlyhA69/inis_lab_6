import { useState } from 'react';
import PropTypes from 'prop-types';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Avatar from '../Avatar/Avatar.jsx';

const MAX_LENGTH = 500;

export default function CommentInput({ placeholder = 'Напишите комментарий', onSubmit }) {
  const [text, setText] = useState('');
  const trimmed = text.trim();

  function handleSubmit(event) {
    event.preventDefault();
    if (!trimmed) return;
    onSubmit(trimmed);
    setText('');
  }

  return (
    <Form className="d-flex gap-3" onSubmit={handleSubmit}>
      <Avatar size={36} />
      <div className="flex-grow-1">
        <Form.Control
          as="textarea"
          rows={3}
          value={text}
          placeholder={placeholder}
          maxLength={MAX_LENGTH}
          onChange={(event) => setText(event.target.value)}
        />
        <div className="d-flex justify-content-between align-items-center mt-2">
          <Form.Text>
            {text.length} / {MAX_LENGTH}
          </Form.Text>
          <Button type="submit" className="rounded-pill px-4" disabled={!trimmed}>
            Отправить
          </Button>
        </div>
      </div>
    </Form>
  );
}

CommentInput.propTypes = {
  placeholder: PropTypes.string,
  onSubmit: PropTypes.func.isRequired,
};
