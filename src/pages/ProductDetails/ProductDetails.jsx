import { useParams } from "react-router-dom";
import TheHeader from "../../components/TheHeader/TheHeader";
import { useEffect, useState } from "react";
import { Container } from "react-bootstrap";

//react bootstrap
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

const URL = "https://fakestoreapi.com/products/";

function ProductDetails() {
  const { id } = useParams();
  const [isLoading, setisLoading] = useState(true);
  const [isError, setisError] = useState(false);
  const [data, setdata] = useState(null);
  const fetchProductDetails = async () => {
    if (isNaN(id)) {
      setisLoading(false);
      setisError(true);
    }
    try {
      const response = await fetch(`${URL}${id}`);
      if (!response.ok) throw new Error("Invalid Product id");
      const data = await response.json();
      setdata(data);
      console.log("fetchProductDetails ---> data --->", data);
    } catch (error) {
      setisError(true);
      console.error(error);
    } finally {
      setisLoading(false);
      console.log("finally !!!");
    }
  };
  useEffect(() => {
    fetchProductDetails();
  }, [id]);

  return (
    <div className="product-details">
      <Container>
        {isLoading && <div>Loading Product details data ...</div>}
        {!isLoading && !isError && <div>Fetched data successfully ...</div>}
        {!isLoading && isError && <div>Failed to Fetch data...</div>}

        {!isLoading && !isError && data && (
          <Card style={{ width: "18rem", margin: "20px auto" }}>
            <Card.Img variant="top" src={data.image} />
            <Card.Body>
              <Card.Title>{data.title}</Card.Title>
              <Card.Text>{data.description}</Card.Text>
              <Card.Text><strong>${data.price}</strong></Card.Text>
              <Button variant="primary">Add to Cart</Button>
            </Card.Body>
          </Card>
        )}
      </Container>
    </div>
  );
}
export default ProductDetails;
