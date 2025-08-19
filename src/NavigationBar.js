import 'boostrap-dist/css/bootstrap.min.css';
import {Navbar, Nav} from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';

function NavigationBar () {
  return (
    <Navbar bg='primary'>
        <Nav>
        <LinkContainer to="/">
            <Nav.Link>Home</Nav.Link>
        </LinkContainer>
        <LinkContainer to="/about">
            <Nav.Link>About</Nav.Link>
        </LinkContainer>
        <LinkContainer to="/contact">
            <Nav.Link>Contact</Nav.Link>
        </LinkContainer>
    </Nav>
  </Navbar>
  );
}
export default NavigationBar;