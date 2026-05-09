import React from "react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App.jsx";

beforeEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});

describe("汉字输入（Unicode 覆盖）", () => {
  const samples = [
    "中文",
    "繁體字",
    "𠀋",
    "𠮷野家",
    "𡃁",
    "测试：𠀋繁體字𠮷",
  ];

  it.each(samples)("支持输入与发送：%s", async (text) => {
    const user = userEvent.setup();

    global.fetch = vi.fn(async () => ({
      ok: true,
      json: async () => ({ reply: "ok" }),
    }));

    render(<App />);

    await user.click(screen.getByRole("button", { name: "登录" }));
    await user.click(screen.getAllByRole("button", { name: /和他\s*聊聊/ })[0]);

    const textarea = screen.getByTestId("chat-textarea");
    expect(screen.getByTestId("send-button")).toBeDisabled();

    fireEvent.input(textarea, { target: { value: text } });
    await waitFor(() => {
      expect(textarea).toHaveValue(text);
    });
    await waitFor(() => {
      expect(screen.getByTestId("send-button")).toBeEnabled();
    });

    await user.click(screen.getByTestId("send-button"));

    await waitFor(() => {
      expect(screen.getByText(text)).toBeInTheDocument();
      expect(screen.getByText("ok")).toBeInTheDocument();
    });
  });
});
