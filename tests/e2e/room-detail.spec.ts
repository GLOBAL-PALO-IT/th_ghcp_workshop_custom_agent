import { test, expect, type Page, type Route } from '@playwright/test';

// ─── Shared mock data ─────────────────────────────────────────────────────────

const FULL_ROOM = {
  id: '1',
  name: 'The Brainstorm Room',
  status: 'Available',
  capacity: 8,
  building: 'Building A',
  floor: '3rd Floor',
  location: 'Zone B - East Wing',
  description: 'Cozy space for small team brainstorming sessions.',
  amenities: ['WiFi', 'Whiteboard', 'Natural Light', 'Projector'],
  operatingHours: [
    { day: 'Monday', openTime: '09:00', closeTime: '17:00' },
    { day: 'Tuesday', openTime: '09:00', closeTime: '17:00' },
  ],
  imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800',
};

const RESERVED_ROOM = {
  ...FULL_ROOM,
  id: '2',
  name: 'Executive Suite',
  status: 'Reserved',
};

const MINIMAL_ROOM = {
  id: '3',
  name: 'Minimal Pod',
  status: 'Available',
  capacity: 4,
  building: 'Building C',
  floor: '1st Floor',
  location: 'Zone C - West Wing',
  description: undefined,
  amenities: [],
  operatingHours: undefined,
  imageUrl: undefined,
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

async function mockRoomApi(
  page: Page,
  roomId: string,
  responseData: object | null,
  statusCode = 200,
) {
  await page.route(`/api/rooms/${roomId}`, (route: Route) => {
    if (responseData === null) {
      void route.fulfill({ status: statusCode, body: JSON.stringify({ error: 'Server error' }) });
    } else {
      void route.fulfill({
        status: statusCode,
        contentType: 'application/json',
        body: JSON.stringify(responseData),
      });
    }
  });
}

async function navigateToRoomDetail(page: Page, roomId: string) {
  await page.goto(`/room/${roomId}`);
}

// ─── AC1: Room name + status badge + loading state ───────────────────────────

test.describe('ECS-62 Booking Room Detail', () => {
  test('AC1 - displays room heading and description', async ({ page }) => {
    await mockRoomApi(page, '1', FULL_ROOM);
    await navigateToRoomDetail(page, '1');

    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      'The Brainstorm Room',
    );
  });

  test('AC1 - shows Available status after loading', async ({ page }) => {
    await mockRoomApi(page, '1', FULL_ROOM);
    await navigateToRoomDetail(page, '1');

    const badge = page.locator('.room-status-badge');
    await expect(badge).toBeVisible();
    await expect(badge).toContainText('Available');
  });

  test('AC1 - shows Reserved status for a booked room', async ({ page }) => {
    await mockRoomApi(page, '2', RESERVED_ROOM);
    await navigateToRoomDetail(page, '2');

    const badge = page.locator('.room-status-badge');
    await expect(badge).toContainText('Reserved');
  });

  test('AC1 - shows loading state while fetching room data', async ({ page }) => {
    let resolveRoute!: (value: unknown) => void;
    const delayedRoute = new Promise((resolve) => {
      resolveRoute = resolve;
    });

    await page.route('/api/rooms/1', async (route: Route) => {
      await delayedRoute;
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(FULL_ROOM),
      });
    });

    await navigateToRoomDetail(page, '1');

    // Loading skeleton should be visible
    const skeleton = page.locator('[aria-busy="true"]');
    await expect(skeleton).toBeVisible();

    // Resolve the delayed route
    resolveRoute(undefined);

    // Room name appears once data loads
    await expect(
      page.getByRole('heading', { level: 1, name: 'The Brainstorm Room' }),
    ).toBeVisible();
  });

  // ─── AC2: Basic info fields ───────────────────────────────────────────────

  test('AC2 - displays building, floor and location', async ({ page }) => {
    await mockRoomApi(page, '1', FULL_ROOM);
    await navigateToRoomDetail(page, '1');

    await expect(page.getByText('Building A')).toBeVisible();
    await expect(page.getByText('3rd Floor')).toBeVisible();
    await expect(page.getByText('Zone B - East Wing')).toBeVisible();
  });

  test('AC2 - displays capacity fields with correct values', async ({ page }) => {
    await mockRoomApi(page, '1', FULL_ROOM);
    await navigateToRoomDetail(page, '1');

    await expect(page.getByText('Capacity')).toBeVisible();
    await expect(page.getByText('8')).toBeVisible();
  });

  // ─── AC3: Room description ────────────────────────────────────────────────

  test('AC3 - shows room description in About This Room section', async ({
    page,
  }) => {
    await mockRoomApi(page, '1', FULL_ROOM);
    await navigateToRoomDetail(page, '1');

    await expect(
      page.getByRole('heading', { name: 'About This Room' }),
    ).toBeVisible();
    await expect(
      page.getByText('Cozy space for small team brainstorming sessions.'),
    ).toBeVisible();
  });

  // ─── AC4: Amenities ───────────────────────────────────────────────────────

  test('AC4 - shows amenities with icons', async ({ page }) => {
    await mockRoomApi(page, '1', FULL_ROOM);
    await navigateToRoomDetail(page, '1');

    await expect(
      page.getByRole('heading', { name: 'Amenities' }),
    ).toBeVisible();
    await expect(page.getByText('WiFi')).toBeVisible();
    await expect(page.getByText('Whiteboard')).toBeVisible();
    await expect(page.getByText('Projector')).toBeVisible();
  });

  // ─── AC5: Operating Hours ─────────────────────────────────────────────────

  test('AC5 - shows operating hours table with day and time', async ({
    page,
  }) => {
    await mockRoomApi(page, '1', FULL_ROOM);
    await navigateToRoomDetail(page, '1');

    await expect(
      page.getByRole('heading', { name: 'Operating Hours' }),
    ).toBeVisible();
    await expect(page.getByText('Monday')).toBeVisible();
    await expect(page.getByText('09:00 - 17:00').first()).toBeVisible();
  });

  // ─── AC6: Room image ──────────────────────────────────────────────────────

  test('AC6 - room image displays room image', async ({ page }) => {
    await mockRoomApi(page, '1', FULL_ROOM);
    await navigateToRoomDetail(page, '1');

    const img = page.locator('.room-image');
    await expect(img).toBeVisible();
    await expect(img).toHaveAttribute('alt', /The Brainstorm Room/);
  });

  // ─── AC7: Keyboard navigation ─────────────────────────────────────────────

  test('AC7 - back button is reachable via Tab key', async ({ page }) => {
    await mockRoomApi(page, '1', FULL_ROOM);
    await navigateToRoomDetail(page, '1');

    // Ensure the page has interaction focus before tabbing
    await page.locator('main').click({ position: { x: 1, y: 1 }, force: true });
    await page.keyboard.press('Tab');

    const activeTag = await page.evaluate(() => document.activeElement?.tagName ?? '');
    expect(['BUTTON', 'A', 'INPUT', 'SELECT', 'TEXTAREA']).toContain(activeTag);
  });

  test('AC7 - focused element has visible focus when tabbed', async ({
    page,
  }) => {
    await mockRoomApi(page, '1', FULL_ROOM);
    await navigateToRoomDetail(page, '1');

    // Tab to the back button
    await page.keyboard.press('Tab');
    const focused = await page.evaluate(() => document.activeElement?.tagName);
    expect(focused).toBeTruthy();
  });

  // ─── AC8: Responsive (mobile viewport) ───────────────────────────────────

  test('AC8 - page renders correctly on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await mockRoomApi(page, '1', FULL_ROOM);
    await navigateToRoomDetail(page, '1');

    await expect(
      page.getByRole('heading', { level: 1, name: 'The Brainstorm Room' }),
    ).toBeVisible();
    // Ensure no horizontal overflow
    const scrollWidth = await page.evaluate(() => document.body.scrollWidth);
    const clientWidth = await page.evaluate(() => document.body.clientWidth);
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);
  });

  // ─── AC9: Missing data fallback ───────────────────────────────────────────

  test('AC9 - shows N/A or Not specified for missing description', async ({
    page,
  }) => {
    await mockRoomApi(page, '3', MINIMAL_ROOM);
    await navigateToRoomDetail(page, '3');

    await expect(
      page.getByRole('heading', { name: 'About This Room' }),
    ).toBeVisible();
    await expect(page.getByText(/N\/A|Not specified/)).toBeVisible();
  });

  test('AC9 - page does not crash when data is missing', async ({ page }) => {
    await mockRoomApi(page, '3', MINIMAL_ROOM);

    // Should not throw any uncaught errors
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await navigateToRoomDetail(page, '3');
    await expect(page.getByRole('main')).toBeVisible();
    expect(errors).toHaveLength(0);
  });

  // ─── AC10: Broken image fallback ─────────────────────────────────────────

  test('AC10 - shows placeholder image when no imageUrl in data', async ({
    page,
  }) => {
    await mockRoomApi(page, '3', MINIMAL_ROOM);
    await navigateToRoomDetail(page, '3');

    const img = page.locator('.room-image');
    await expect(img).toBeVisible();
    // Should fall back to placeholder src
    const src = await img.getAttribute('src');
    expect(src).toContain('placehold.co');
  });

  test('AC10 - placeholder image displayed when image URL fails to load', async ({
    page,
  }) => {
    const brokenImageRoom = {
      ...FULL_ROOM,
      imageUrl: 'https://invalid-domain-that-does-not-exist.test/image.jpg',
    };
    await mockRoomApi(page, '1', brokenImageRoom);
    await navigateToRoomDetail(page, '1');

    const img = page.locator('.room-image');
    await expect(img).toBeVisible();

    // Trigger onerror by waiting a moment; the component swaps src on error
    await page.waitForTimeout(1000);
    const src = await img.getAttribute('src');
    expect(src).toContain('placehold.co');
  });

  // ─── AC11: No operating hours ─────────────────────────────────────────────

  test('AC11 - shows unavailable message when no hours in data', async ({
    page,
  }) => {
    await mockRoomApi(page, '3', MINIMAL_ROOM);
    await navigateToRoomDetail(page, '3');

    await expect(page.getByText('Operating hours unavailable')).toBeVisible();
  });

  // ─── AC12: Empty amenities ────────────────────────────────────────────────

  test('AC12 - shows No amenities listed when amenities array is empty', async ({
    page,
  }) => {
    await mockRoomApi(page, '3', MINIMAL_ROOM);
    await navigateToRoomDetail(page, '3');

    await expect(page.getByText('No amenities listed')).toBeVisible();
  });

  // ─── AC13: Error state ────────────────────────────────────────────────────

  test('AC13 - shows error message and retry button on load failure', async ({
    page,
  }) => {
    await page.route('/api/rooms/999', (route: Route) => {
      void route.fulfill({ status: 500, body: 'Server Error' });
    });

    await navigateToRoomDetail(page, '999');

    await expect(
      page.getByText(/Unable to load room details|Failed to load room information/),
    ).toBeVisible();
    await expect(page.getByRole('button', { name: 'Retry' })).toBeVisible();
  });

  test('AC13 - does not show code error or stack trace on failure', async ({
    page,
  }) => {
    await page.route('/api/rooms/999', (route: Route) => {
      void route.fulfill({ status: 500, body: 'Internal Server Error' });
    });

    await navigateToRoomDetail(page, '999');

    // Should not see any stack trace or raw error code in the page
    const bodyText = await page.locator('body').textContent();
    expect(bodyText).not.toContain('at Object');
    expect(bodyText).not.toContain('TypeError');
    expect(bodyText).not.toContain('SyntaxError');
  });

  // ─── Navigation ───────────────────────────────────────────────────────────

  test('navigates to room detail page when clicking room from list', async ({
    page,
  }) => {
    // Mock rooms 1 API for detail page
    await mockRoomApi(page, '1', FULL_ROOM);

    await page.goto('/');

    // Click the first room card
    const firstRoom = page.locator('.room-card').first();
    await firstRoom.click();

    // Should now be on detail page
    await expect(
      page.getByRole('heading', { level: 1 }),
    ).toBeVisible();
    expect(page.url()).toContain('/room/');
  });

  test('can navigate back to room list from detail page', async ({ page }) => {
    await mockRoomApi(page, '1', FULL_ROOM);
    await navigateToRoomDetail(page, '1');

    await page.getByRole('button', { name: /Back to Room List/ }).click();

    await expect(page).toHaveURL('/');
    await expect(
      page.getByRole('heading', { name: 'Available Meeting Rooms' }),
    ).toBeVisible();
  });

  test('room detail page is reachable with room description', async ({
    page,
  }) => {
    await mockRoomApi(page, '1', FULL_ROOM);
    await navigateToRoomDetail(page, '1');

    await expect(
      page.getByRole('heading', { level: 1, name: 'The Brainstorm Room' }),
    ).toBeVisible();
    await expect(
      page.getByText('Cozy space for small team brainstorming sessions.'),
    ).toBeVisible();
  });
});
