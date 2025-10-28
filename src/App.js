import React, { Component } from "react";
import { Col, Container, Row } from "reactstrap";
import CategoryList from "./CategoryList";
import Navi from "./Navi";
import ProductList from "./ProductList";

export default class App extends Component {
  state = { currentCategory: "", products: [], cart:[] };

   componentDidMount(){
    this.getProducts();
  }


  changeCategory = (category) => {
    this.setState({ currentCategory: category.categoryName });
    this.getProducts(category.id);
  };

  getProducts = (id) => {
    let url = "http://localhost:3000/products";
    if(id){
      url+="?categoryId="+id;
    }
    fetch(url)
      .then((response) => response.json())
      .then((data) => this.setState({ products: data }));
  };

   addToCart=(product)=>{
    let newCart = this.state.cart;
    var addedNewItem = newCart.find(c=>c.product.id === product.id)
    if(addedNewItem){
      addedNewItem.quantity+=1
    }else{
      newCart.push({product:product,quantity:1})
      this.setState({cart:newCart})
    }
        
  }

  render() {
    let categoryInfo = { title: "Category List" };
    let productInfo = { title: "Product List" };
    return (
      <div>
        <Container>
       
            <Navi cart={this.state.cart}/>
      
          {/* -------------- Body start --------------- */}
          <Row>
            <Col xs="3">
              <CategoryList
                changeCategory={this.changeCategory}
                info={categoryInfo}
              />
            </Col>

            <Col xs="9">
              <ProductList
                addToCart={this.addToCart}
                products={this.state.products}
                currentCategory={this.state.currentCategory}
                info={productInfo}
              />
            </Col>
          </Row>
        </Container>
      </div>
    );
  }
}
