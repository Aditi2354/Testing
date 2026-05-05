
import { render, screen } from "@testing-library/react";
import ProductComponent from "./ProductList";
import { describe, it, expect } from "vitest";

describe("product component", () => {
  it("renders correct or not", () => {
    render(<ProductComponent />);
    
    const heading = screen.getByRole("heading", { name: /product list/i });
    expect(heading).toBeDefined();

    expect(screen.getByText("Wireless Headphones")).toBeDefined();
    expect(screen.getByText("79.99")).toBeDefined();

    expect(screen.getAllByText('USB-C Cable')).toBeDefined()
    expect(screen.getAllByText('12.99')).toBeDefined()
  });
});