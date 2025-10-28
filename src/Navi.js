import React,{Component} from "react";
import {
  Navbar,
  NavbarBrand,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,

} from "reactstrap";
export default class Navi extends Component {

render() {
  return (
    <div>
      <Navbar >
        <NavbarBrand href="/">reactstrap</NavbarBrand>
        <UncontrolledDropdown nav inNavbar>
          <DropdownToggle nav caret>
            Options
          </DropdownToggle>
          <DropdownMenu right>
            <DropdownItem>{this.props.cart.length}</DropdownItem>
            <DropdownItem divider />
            <DropdownItem>============</DropdownItem>
          </DropdownMenu>
        </UncontrolledDropdown>
      </Navbar>
    </div>
  );
}
}

