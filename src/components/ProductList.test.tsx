import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ProductList from "./ProductList";

const mockProducts = [
  {
    id: "1",
    image: "img1.jpg",
    name: "Red Shoe",
    rating: { stars: 4, count: 5 },
    priceCents: 1000,
    category: "Fashion",
  },
  {
    id: "2",
    image: "img2.jpg",
    name: "Blue Laptop",
    rating: { stars: 4.5, count: 8 },
    priceCents: 50000,
    category: "Electronics",
  },
];

beforeEach(() => {
  global.fetch = vi.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve(mockProducts),
    }),
  ) as unknown as typeof fetch;
});

it("filters products when a category button is clicked", async () => {
  render(
    <MemoryRouter>
      <ProductList />
    </MemoryRouter>,
  );

  await waitFor(() => screen.getByText("Red Shoe"));

  expect(screen.getByText("Red Shoe")).toBeInTheDocument();
  expect(screen.getByText("Blue Laptop")).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Fashion" }));

  expect(screen.getByText("Red Shoe")).toBeInTheDocument();
  expect(screen.queryByText("Blue Laptop")).not.toBeInTheDocument();
});
