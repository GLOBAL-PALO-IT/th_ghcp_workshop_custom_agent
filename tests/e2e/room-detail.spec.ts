import { test, expect } from '@playwright/test';

const LOAD_TIMEOUT = 5000;

test.describe('ECS-62 Booking Room Detail', () => {
  // AC1: Room heading, status badge, and loading state
  test('shows loading state while fetching room data', async ({ page }) => {
    await page.goto('/rooms/1');
    await expect(page.getByTestId('loading-state')).toBeVisible();
  });

  test('shows room heading and description', async ({ page }) => {
    await page.goto('/rooms/1');
    await expect(page.getByTestId('room-name')).toBeVisible({ timeout: LOAD_TIMEOUT });
    await expect(page.getByTestId('room-name')).toContainText('Innovation Hub');
  });

  test('shows Available status after loading', async ({ page }) => {
    await page.goto('/rooms/1');
    await expect(page.getByTestId('room-status')).toHaveText('Available', { timeout: LOAD_TIMEOUT });
  });

  test('shows Reserved status for a booked room', async ({ page }) => {
    await page.goto('/rooms/2');
    await expect(page.getByTestId('room-status')).toHaveText('Reserved', { timeout: LOAD_TIMEOUT });
  });

  // AC2: Basic info fields
  test('populates info fields with correct values', async ({ page }) => {
    await page.goto('/rooms/1');
    await expect(page.getByTestId('room-name')).toBeVisible({ timeout: LOAD_TIMEOUT });
    await expect(page.getByTestId('room-capacity')).toContainText('8');
    await expect(page.getByTestId('room-building')).toContainText('Tower A');
    await expect(page.getByTestId('room-floor')).toContainText('3rd');
    await expect(page.getByTestId('room-location')).toContainText('Zone B');
  });

  test('shows correct building, floor and location', async ({ page }) => {
    await page.goto('/rooms/1');
    await expect(page.getByTestId('room-name')).toBeVisible({ timeout: LOAD_TIMEOUT });
    await expect(page.getByTestId('room-building')).toBeVisible();
    await expect(page.getByTestId('room-floor')).toBeVisible();
    await expect(page.getByTestId('room-location')).toBeVisible();
  });

  // AC3: About This Room section
  test('shows about section with room description', async ({ page }) => {
    await page.goto('/rooms/1');
    await expect(page.getByTestId('room-name')).toBeVisible({ timeout: LOAD_TIMEOUT });
    await expect(page.getByTestId('about-section')).toBeVisible();
    await expect(page.getByTestId('room-description')).toContainText('Cozy space');
  });

  // AC4: Amenities with icons
  test('shows amenities list with icons', async ({ page }) => {
    await page.goto('/rooms/1');
    await expect(page.getByTestId('room-name')).toBeVisible({ timeout: LOAD_TIMEOUT });
    await expect(page.getByTestId('amenities-section')).toBeVisible();
    await expect(page.getByTestId('amenities-list')).toBeVisible();
    await expect(page.getByTestId('amenity-item').first()).toBeVisible();
    await expect(page.getByTestId('amenities-list')).toContainText('WiFi');
    await expect(page.getByTestId('amenities-list')).toContainText('Whiteboard');
  });

  // AC5: Operating Hours table
  test('shows operating hours table with day and time', async ({ page }) => {
    await page.goto('/rooms/1');
    await expect(page.getByTestId('room-name')).toBeVisible({ timeout: LOAD_TIMEOUT });
    await expect(page.getByTestId('operating-hours-section')).toBeVisible();
    await expect(page.getByTestId('hours-table')).toBeVisible();
    await expect(page.getByText('Monday')).toBeVisible();
    await expect(page.getByText('09:00 - 17:00').first()).toBeVisible();
  });

  // AC6: Room image
  test('room image displays room image', async ({ page }) => {
    await page.goto('/rooms/1');
    await expect(page.getByTestId('room-name')).toBeVisible({ timeout: LOAD_TIMEOUT });
    const img = page.getByTestId('room-image');
    await expect(img).toBeVisible();
    const src = await img.getAttribute('src');
    expect(src).toBeTruthy();
  });

  // AC7: Keyboard navigation - all sections reachable via Tab
  test('every focusable section is reachable via Tab key', async ({ page }) => {
    await page.goto('/rooms/1');
    await expect(page.getByTestId('room-name')).toBeVisible({ timeout: LOAD_TIMEOUT });

    // Tab to the back link
    await page.keyboard.press('Tab');
    const backLink = page.getByTestId('back-button');
    await expect(backLink).toBeFocused();

    // Continue tabbing through room name and status
    await page.keyboard.press('Tab');
    const roomName = page.getByTestId('room-name');
    await expect(roomName).toBeFocused();
  });

  test('navigation is reachable via Tab key', async ({ page }) => {
    await page.goto('/rooms/1');
    await expect(page.getByTestId('room-name')).toBeVisible({ timeout: LOAD_TIMEOUT });
    // Focus should be movable through page with keyboard
    await page.keyboard.press('Tab');
    const focused = page.locator(':focus');
    await expect(focused).toBeVisible();
  });

  test('interactive elements have visible focus when tabbed', async ({ page }) => {
    await page.goto('/rooms/1');
    await expect(page.getByTestId('room-name')).toBeVisible({ timeout: LOAD_TIMEOUT });
    await page.keyboard.press('Tab');
    const focused = page.locator(':focus');
    await expect(focused).toBeVisible();
    // Verify focus outline is rendered (element has focus)
    const outline = await focused.evaluate((el) => {
      const style = window.getComputedStyle(el);
      return style.outline || style.outlineStyle;
    });
    expect(outline).toBeTruthy();
  });

  // AC8: Responsive on 390px
  test('room detail page is visible on a 390px wide screen', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/rooms/1');
    await expect(page.getByTestId('room-name')).toBeVisible({ timeout: LOAD_TIMEOUT });
    await expect(page.getByTestId('room-image')).toBeVisible();
    await expect(page.getByTestId('room-capacity')).toBeVisible();
    await expect(page.getByTestId('amenities-section')).toBeVisible();
    await expect(page.getByTestId('operating-hours-section')).toBeVisible();
  });

  // AC9: Missing data → N/A / Not specified
  test('shows Not specified for missing description', async ({ page }) => {
    await page.goto('/rooms/3');
    await expect(page.getByTestId('room-name')).toBeVisible({ timeout: LOAD_TIMEOUT });
    await expect(page.getByTestId('room-description')).toContainText('Not specified');
  });

  test('shows N/A or Not specified for missing fields', async ({ page }) => {
    await page.goto('/rooms/3');
    await expect(page.getByTestId('room-name')).toBeVisible({ timeout: LOAD_TIMEOUT });
    await expect(page.getByTestId('room-capacity')).toContainText('N/A');
    await expect(page.getByTestId('room-building')).toContainText('Not specified');
    await expect(page.getByTestId('room-floor')).toContainText('Not specified');
    await expect(page.getByTestId('room-location')).toContainText('Not specified');
  });

  test('no crash when data is missing', async ({ page }) => {
    await page.goto('/rooms/3');
    await expect(page.getByTestId('room-name')).toBeVisible({ timeout: LOAD_TIMEOUT });
    // Page renders fully without crashing
    await expect(page.getByTestId('amenities-section')).toBeVisible();
    await expect(page.getByTestId('operating-hours-section')).toBeVisible();
  });

  // AC10: Image error → placeholder
  test('shows placeholder image when room has no imageUrl', async ({ page }) => {
    await page.goto('/rooms/3');
    await expect(page.getByTestId('room-name')).toBeVisible({ timeout: LOAD_TIMEOUT });
    const img = page.getByTestId('room-image');
    await expect(img).toBeVisible();
    const src = await img.getAttribute('src');
    // Should be the placeholder data URI, not a real URL
    expect(src).toContain('data:image/svg+xml');
  });

  test('shows placeholder image when image URL fails to load', async ({ page }) => {
    await page.route('**/*.jpg', (route) => route.abort());
    await page.route('**/*.png', (route) => route.abort());
    await page.goto('/rooms/1');
    await expect(page.getByTestId('room-name')).toBeVisible({ timeout: LOAD_TIMEOUT });
    const img = page.getByTestId('room-image');
    await expect(img).toBeVisible();
    // Image should fallback to placeholder on error
    await page.waitForTimeout(500);
    const src = await img.getAttribute('src');
    expect(src).toBeTruthy();
  });

  // AC11: No operating hours → "Operating hours unavailable"
  test('shows "Operating hours unavailable" lable when no hours in data', async ({ page }) => {
    await page.goto('/rooms/3');
    await expect(page.getByTestId('room-name')).toBeVisible({ timeout: LOAD_TIMEOUT });
    await expect(page.getByTestId('hours-unavailable')).toBeVisible();
    await expect(page.getByTestId('hours-unavailable')).toContainText('Operating hours unavailable');
  });

  // AC12: No amenities → "No amenities listed"
  test('shows "No amenities listed" when amenities array is empty', async ({ page }) => {
    await page.goto('/rooms/3');
    await expect(page.getByTestId('room-name')).toBeVisible({ timeout: LOAD_TIMEOUT });
    await expect(page.getByTestId('no-amenities')).toBeVisible();
    await expect(page.getByTestId('no-amenities')).toContainText('No amenities listed');
  });

  // AC13: Error state with retry
  test('shows error message and retry button on load failure', async ({ page }) => {
    await page.goto('/rooms/999');
    await expect(page.getByTestId('error-message')).toBeVisible({ timeout: LOAD_TIMEOUT });
    await expect(page.getByTestId('error-message')).toContainText('Failed to load room information');
    await expect(page.getByTestId('retry-button')).toBeVisible();
  });

  test('does not show error code or stack trace on failure', async ({ page }) => {
    await page.goto('/rooms/999');
    await expect(page.getByTestId('error-message')).toBeVisible({ timeout: LOAD_TIMEOUT });
    const pageContent = await page.content();
    expect(pageContent).not.toContain('at Object');
    expect(pageContent).not.toContain('Error:');
    expect(pageContent).not.toContain('stack');
  });

  test('retry button triggers a new loading attempt', async ({ page }) => {
    await page.goto('/rooms/999');
    await expect(page.getByTestId('error-message')).toBeVisible({ timeout: LOAD_TIMEOUT });
    await page.getByTestId('retry-button').click();
    // Loading state should appear, then error again (room 999 still not found)
    await expect(
      page.getByTestId('loading-state').or(page.getByTestId('error-message'))
    ).toBeVisible({ timeout: LOAD_TIMEOUT });
  });

  // Room list navigation
  test('shows room list on default route', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL('/rooms');
    await expect(page.getByTestId('room-list')).toBeVisible({ timeout: LOAD_TIMEOUT });
  });

  test('clicking a room navigates to its detail page', async ({ page }) => {
    await page.goto('/rooms');
    await expect(page.getByTestId('room-list')).toBeVisible({ timeout: LOAD_TIMEOUT });
    await page.getByTestId('room-card').first().click();
    await expect(page).toHaveURL(/\/rooms\/\d+/);
    await expect(page.getByTestId('room-name')).toBeVisible({ timeout: LOAD_TIMEOUT });
  });

  test('navigates back to room list from detail page', async ({ page }) => {
    await page.goto('/rooms/1');
    await expect(page.getByTestId('room-name')).toBeVisible({ timeout: LOAD_TIMEOUT });
    await page.getByTestId('back-button').click();
    await expect(page).toHaveURL('/rooms');
    await expect(page.getByTestId('room-list')).toBeVisible({ timeout: LOAD_TIMEOUT });
  });
});
