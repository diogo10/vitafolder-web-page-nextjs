import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Header } from "./Header";

describe("Header", () => {
  it("renders brand and primary navigation without a Get Started action", () => {
    render(<Header />);
    expect(screen.getByLabelText(/housemira home/i)).toBeInTheDocument();
    const primaryNav = screen.getByRole("navigation", { name: /primary/i });
    expect(primaryNav).toBeInTheDocument();
    expect(within(primaryNav).getByRole("link", { name: /^features$/i })).toHaveAttribute(
      "href",
      "/#features"
    );
    expect(within(primaryNav).queryByRole("link", { name: /get started/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /^pricing$/i })).not.toBeInTheDocument();
  });

  it("toggles the mobile menu open and closed without a Get Started action", async () => {
    const user = userEvent.setup();
    render(<Header />);

    await user.click(screen.getByRole("button", { name: /open menu/i }));
    const mobileNav = screen.getByRole("navigation", { name: /mobile/i });
    expect(mobileNav).toBeInTheDocument();
    expect(within(mobileNav).getByRole("link", { name: /^features$/i })).toBeInTheDocument();
    expect(within(mobileNav).queryByRole("link", { name: /get started/i })).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /close menu/i }));
    expect(screen.queryByRole("navigation", { name: /mobile/i })).not.toBeInTheDocument();
  });

  it("closes the mobile menu when a link is selected", async () => {
    const user = userEvent.setup();
    render(<Header />);

    await user.click(screen.getByRole("button", { name: /open menu/i }));
    const mobileNav = screen.getByRole("navigation", { name: /mobile/i });
    await user.click(within(mobileNav).getByRole("link", { name: /^features$/i }));
    expect(screen.queryByRole("navigation", { name: /mobile/i })).not.toBeInTheDocument();
  });
});
