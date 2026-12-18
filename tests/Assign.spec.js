import { expect, test } from "@playwright/test";

test("Simple Form Demo - displays entered message", async ({ page }) => {
  await page.goto(
    "https://www.lambdatest.com/selenium-playground/simple-form-demo/",
    { waitUntil: "networkidle" }
  );

  await expect(page).toHaveURL(/simple-form-demo/);

  const message = "Welcome to LambdaTest";
  await page.getByPlaceholder("Please enter your Message").fill(message);
  await page.getByRole("button", { name: "Get Checked Value" }).click();

  await expect(page.getByText(message, { exact: true })).toBeVisible();
});
