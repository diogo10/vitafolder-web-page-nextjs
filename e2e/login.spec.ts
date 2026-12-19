import { expect, test } from "@playwright/test";

// Sign-in happens server-side and the E2E server points SUPABASE_URL at the
// local GoTrue stand-in (see playwright.config.ts + supabase-mock.mjs), so no
// request can reach a live Supabase project.
const VALID_EMAIL = "ada@example.com";
const VALID_PASSWORD = "e2e-valid-password";

test("login page renders the email/password form", async ({ page }) => {
  await page.goto("/login");
  await expect(page.getByRole("heading", { name: /welcome back/i })).toBeVisible();
  await expect(page.getByLabel(/email address/i)).toBeVisible();
  await expect(page.getByLabel(/^password$/i)).toBeVisible();
  await expect(page.getByRole("button", { name: /^sign in$/i })).toBeVisible();
  await expect(page.getByText(/all rights reserved/i)).toBeVisible();
});

test("landing page does not display a Get Started call to action", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: /get started/i })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: /ready to simplify family life/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /google play/i })).toBeVisible();
});

test("login validates empty fields before submitting", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("button", { name: /^sign in$/i }).click();
  await expect(page.getByText(/enter your email address/i)).toBeVisible();
  await expect(page.getByText(/enter your password/i)).toBeVisible();
});

test("login rejects invalid credentials with a safe message", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel(/email address/i).fill(VALID_EMAIL);
  await page.getByLabel(/^password$/i).fill("wrong-password");
  await page.getByRole("button", { name: /^sign in$/i }).click();

  await expect(page.getByText(/incorrect email or password/i)).toBeVisible();
  await expect(page).toHaveURL(/\/login$/);
});

test("login signs in with valid credentials and opens the dashboard", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel(/email address/i).fill(VALID_EMAIL);
  await page.getByLabel(/^password$/i).fill(VALID_PASSWORD);
  await page.getByRole("button", { name: /^sign in$/i }).click();

  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByRole("heading", { name: /^dashboard$/i })).toBeVisible();
  await expect(page.getByText(new RegExp(`welcome, ${VALID_EMAIL}`, "i"))).toBeVisible();
});
