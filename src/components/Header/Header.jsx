import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import logo from '../../assets/logo.svg';
import { selectActiveTag } from '../../store/filtersSlice.js';

export default function Header({ onPost }) {
  const activeTag = useSelector(selectActiveTag);

  return (
    <Navbar expand="md" bg="white" className="border-bottom">
      <Container>
        <Navbar.Brand href="#">
          <img src={logo} alt="Кадр" height={32} />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto">
            <Nav.Link href="#feed">Рецензии</Nav.Link>
            <Nav.Link href="#discussion">Обсуждение</Nav.Link>
          </Nav>
          <span className="text-secondary small me-3">
            {activeTag ? `Тег: ${activeTag}` : 'Все рецензии'}
          </span>
          <Button className="rounded-pill px-4" onClick={onPost}>
            Написать
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

Header.propTypes = {
  onPost: PropTypes.func,
};
