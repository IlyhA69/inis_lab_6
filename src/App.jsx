import { useState } from 'react';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import ListGroup from 'react-bootstrap/ListGroup';
import Row from 'react-bootstrap/Row';
import Header from './components/Header/Header.jsx';
import ArticleList from './components/ArticleList/ArticleList.jsx';
import TagFilter from './components/TagFilter/TagFilter.jsx';
import CommentInput from './components/CommentInput/CommentInput.jsx';
import Avatar from './components/Avatar/Avatar.jsx';
import { articles, tags } from './data/articles.js';

const initialComments = [
  { id: 1, author: 'Олег', text: 'Пересмотрел после рецензии. Сцена с дрезиной всё так же лучшая.' },
  { id: 2, author: 'Катя', text: 'Согласна про большой экран, дома фильм теряет половину.' },
];

export default function App() {
  const [comments, setComments] = useState(initialComments);

  function addComment(text) {
    setComments([...comments, { id: Date.now(), author: 'Вы', text }]);
  }

  return (
    <>
      <Header onPost={() => console.log('Новая рецензия')} />
      <Container as="main" className="py-4 py-lg-5">
        <section id="feed">
          <h1 className="mb-3">Свежие рецензии</h1>
          <TagFilter tags={tags} />
          <ArticleList articles={articles} />
        </section>

        <Row as="section" id="discussion" className="mt-5">
          <Col lg={8}>
            <h2 className="fs-3 mb-3">Комментарии к рецензии на «{articles[0].film}»</h2>
            <ListGroup variant="flush" className="mb-4">
              {comments.map((comment) => (
                <ListGroup.Item key={comment.id} className="d-flex gap-3 px-0 bg-transparent">
                  <Avatar size={36} />
                  <div>
                    <div className="fw-semibold">{comment.author}</div>
                    <div>{comment.text}</div>
                  </div>
                </ListGroup.Item>
              ))}
            </ListGroup>
            <CommentInput onSubmit={addComment} />
          </Col>
        </Row>
      </Container>
    </>
  );
}
