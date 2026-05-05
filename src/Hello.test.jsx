import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import  Hello  from "./Hello";

describe("Hello Component", () => {

  it("renders correct text", () => {
    render(<Hello />);

    const text = screen.getByText("Hello miss Aditi");

    expect(text).toBeDefined()
  });

});