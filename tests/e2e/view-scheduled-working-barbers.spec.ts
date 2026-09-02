import { test, expect } from '@playwright/test';

test.describe('View Scheduled Working Barbers', () => {
  test('shows the page heading', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: 'Scheduled Working Barbers' })).toBeVisible();
  });

  test('shows scheduled barbers as eligible assignment choices when barbers are scheduled', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Appointment date').fill('2026-09-03');

    const list = page.getByTestId('scheduled-barbers-list');
    await expect(list).toBeVisible();
    await expect(page.getByTestId('scheduled-barber-item')).toHaveCount(3);
    await expect(list).toContainText('Alex Rivera');
    await expect(list).toContainText('Jamie Chen');
    await expect(list).toContainText('Morgan Lee');
  });

  test('shows a clear message when no barbers are scheduled for the date', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Appointment date').fill('2026-09-04');

    const emptyState = page.getByTestId('scheduled-barbers-empty');
    await expect(emptyState).toBeVisible();
    await expect(emptyState).toContainText('No eligible barbers are available');
  });
});
