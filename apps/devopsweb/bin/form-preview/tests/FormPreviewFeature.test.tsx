import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FormPreviewFeature } from "../index";
import { useFormPreviewStore } from "../store/form-preview.store";

beforeEach(() => useFormPreviewStore.setState(useFormPreviewStore.getInitialState(), true));
afterEach(() => vi.restoreAllMocks());

describe("FormPreviewFeature", () => {
  it("updates settings live, preserves answers, and provides blank-text fallbacks", async () => {
    const user = userEvent.setup();
    render(<FormPreviewFeature />);
    await user.type(screen.getByRole("textbox", { name: "Your name" }), "Alex");
    const initialSettings = useFormPreviewStore.getState().settings;
    for (const [label, value] of [
      ["Form title", "Contact us"],
      ["Field label", "Full name"],
    ]) {
      const input = screen.getByRole("textbox", { name: label });
      await user.clear(input);
      await user.type(input, value);
    }
    expect(screen.getByRole("heading", { name: "Contact us" })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Full name" })).toHaveValue("Alex");
    expect(initialSettings.title).toBe("My first form");
    await user.clear(screen.getByRole("textbox", { name: "Form title" }));
    await user.clear(screen.getByRole("textbox", { name: "Field label" }));
    expect(screen.getByRole("heading", { name: "Untitled form" })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Name" })).toHaveValue("Alex");
  });

  it("resets configuration only after confirmation and keeps the preview answer", async () => {
    const user = userEvent.setup();
    const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
    render(<FormPreviewFeature />);
    await user.type(screen.getByRole("textbox", { name: "Your name" }), "Alex");
    await user.type(screen.getByRole("textbox", { name: "Form title" }), " edited");
    await user.click(screen.getByRole("button", { name: "Reset settings" }));
    expect(screen.getByRole("textbox", { name: "Form title" })).toHaveValue("My first form edited");
    confirm.mockReturnValue(true);
    await user.click(screen.getByRole("button", { name: "Reset settings" }));
    expect(screen.getByRole("textbox", { name: "Form title" })).toHaveValue("My first form");
    expect(screen.getByRole("textbox", { name: "Your name" })).toHaveValue("Alex");
  });
});
