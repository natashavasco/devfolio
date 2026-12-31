import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

test("opens the XYZ Reality page from the home page", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: /natasha's devfolio/i }));
  expect(
    screen.getByRole("heading", { name: "XYZ Reality" })
  ).toBeInTheDocument();
  expect(screen.getByRole("navigation")).toBeInTheDocument();
});
