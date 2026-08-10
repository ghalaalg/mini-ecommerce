import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ProductCard from "./ProductCard";

const mockProduct = {
  id: "1",
  image: "https://example.com/image.jpg",
  name: "Test Product",
  rating: { stars: 4.5, count: 10 },
  priceCents: 2000,
  category: "Test Category",
};

it("displays the product's name and price", () => {
  render(<ProductCard product={mockProduct} />);

  expect(screen.getByText("Test Product")).toBeInTheDocument();
  expect(screen.getByText("$20.00")).toBeInTheDocument();
});
