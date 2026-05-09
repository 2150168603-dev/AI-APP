import { test, expect } from "@playwright/test";

test("拼音确定同步到发送框，发送按钮启用/禁用正确", async ({ page }) => {
  await page.route("**/chat", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ reply: "ok" }),
    });
  });

  await page.goto("/");

  await page.getByRole("button", { name: "登录", exact: true }).click();

  await page.getByRole("button", { name: /和他\s*聊聊/ }).first().click();

  await expect(page.getByTestId("send-button")).toBeDisabled();

  const input = page.getByTestId("chat-textarea");
  await input.fill("测试：𠀋繁體字𠮷");
  await expect(page.getByTestId("send-button")).toBeEnabled();
  await expect(page.getByTestId("send-button")).toBeEnabled();

  await page.getByTestId("send-button").click();

  await expect(page.getByText("你")).toBeVisible();
  await expect(page.getByText("测试：𠀋繁體字𠮷")).toBeVisible();

  await expect(page.getByTestId("send-button")).toBeDisabled();
});
});
