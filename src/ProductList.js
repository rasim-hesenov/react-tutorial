import React, { Component } from "react";
import { Table,Badge } from "reactstrap";

export default class ProductList extends Component {

 
  render() {
    return (
      <div>
        <h2>{this.props.info.title}</h2>

        <Table>
          <thead>
            <tr>
              <th>#</th>
              <th>Məhsulun adı</th>
              <th>Qiyməti</th>
              <th>Ətraflı</th>
              <th>Toplam sayı</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {this.props.products.map((product) => (
              <tr key={product.id}>
                <th scope="row">{product.id}</th>
                <td>{product.productName}</td>
                <td>{product.unitPrice}</td>
                <td>{product.quantityPerUnit}</td>
                <td>{product.unitsInStock}</td>
                <h5> <Badge onClick={()=>this.props.addToCart(product)} color="info">Səpətə əlavə et</Badge></h5>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    );
  }
}
