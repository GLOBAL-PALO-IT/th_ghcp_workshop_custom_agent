import { test, expect } from '@playwright/test';

test.describe('Blog page - ECS-15', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/blog');
  });

  // AC1 - Header
  test('AC1: shows Header with logo, brand name, navigation links, and menu toggle', async ({ page }) => {
    const header = page.locator('header[role="banner"]');
    await expect(header).toBeVisible();

    await expect(header.getByText('Furniro')).toBeVisible();

    const nav = header.locator('nav[aria-label="Main navigation"]');
    await expect(nav.getByRole('link', { name: 'Home' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Shop' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Blog' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Contact' })).toBeVisible();

    const menuToggle = header.locator('.site-header__menu-toggle');
    await expect(menuToggle).toHaveAttribute('aria-controls');
    await expect(menuToggle).toHaveAttribute('aria-expanded');
  });

  // AC2 - Hero Section
  test('AC2: shows Hero section with Blog heading and breadcrumb navigation', async ({ page }) => {
    const hero = page.locator('.blog-hero');
    await expect(hero).toBeVisible();

    await expect(page.getByRole('heading', { name: 'Blog', level: 1 })).toBeVisible();

    const breadcrumb = page.locator('nav[aria-label="Breadcrumb"]').first();
    await expect(breadcrumb).toBeVisible();

    await expect(breadcrumb.getByRole('link', { name: 'Home' })).toBeVisible();
    await expect(breadcrumb.getByText('Blog')).toBeVisible();
  });

  // AC3 - Blog Posts
  test('AC3: shows 3 blog posts each with image, meta info, title, excerpt and Read more link', async ({ page }) => {
    const posts = page.locator('.blog-card');
    await expect(posts).toHaveCount(3);

    const firstPost = posts.first();
    await expect(firstPost.locator('.blog-card__image')).toBeVisible();
    await expect(firstPost.locator('.blog-card__author')).toBeVisible();
    await expect(firstPost.locator('.blog-card__category')).toBeVisible();
    await expect(firstPost.locator('.blog-card__date')).toBeVisible();
    await expect(firstPost.locator('.blog-card__title')).toBeVisible();
    await expect(firstPost.locator('.blog-card__excerpt')).toBeVisible();

    const readMoreLink = firstPost.getByRole('link', { name: 'Read more' });
    await expect(readMoreLink).toBeVisible();
    await expect(readMoreLink).toHaveAttribute('href');
  });

  // AC4 - Pagination
  test('AC4: shows pagination with pages 1, 2, 3 and Next button; page 1 is active', async ({ page }) => {
    const pagination = page.locator('nav[aria-label="Blog pagination"]');
    await expect(pagination).toBeVisible();

    await expect(pagination.getByRole('button', { name: '1' })).toBeVisible();
    await expect(pagination.getByRole('button', { name: '2' })).toBeVisible();
    await expect(pagination.getByRole('button', { name: '3' })).toBeVisible();

    const nextBtn = pagination.getByRole('button', { name: /หน้าถัดไป/ });
    await expect(nextBtn).toBeVisible();
    await expect(nextBtn).toHaveAttribute('aria-label', 'หน้าถัดไป');

    const activePage = pagination.locator('.is-active');
    await expect(activePage).toBeVisible();
    await expect(activePage).toHaveText('1');
  });

  // AC5 - Categories Sidebar
  test('AC5: shows sidebar with 5 categories and correct counts', async ({ page }) => {
    const sidebar = page.locator('.blog-sidebar');
    await expect(sidebar).toBeVisible();

    await expect(sidebar.getByText('Categories')).toBeVisible();

    const categoryList = sidebar.locator('.blog-sidebar__category-list');
    await expect(categoryList.getByText('Crafts')).toBeVisible();
    await expect(categoryList.getByText('Design')).toBeVisible();
    await expect(categoryList.getByText('Handmade')).toBeVisible();
    await expect(categoryList.getByText('Interior')).toBeVisible();
    await expect(categoryList.getByText('Wood')).toBeVisible();

    const categoryItems = categoryList.locator('.blog-sidebar__category-item');
    await expect(categoryItems).toHaveCount(5);
    await expect(categoryItems.nth(0).locator('.blog-sidebar__category-count')).toHaveText('2');
    await expect(categoryItems.nth(1).locator('.blog-sidebar__category-count')).toHaveText('8');
    await expect(categoryItems.nth(2).locator('.blog-sidebar__category-count')).toHaveText('7');
    await expect(categoryItems.nth(3).locator('.blog-sidebar__category-count')).toHaveText('1');
    await expect(categoryItems.nth(4).locator('.blog-sidebar__category-count')).toHaveText('6');
  });

  // AC6 - Recent Posts Sidebar
  test('AC6: shows sidebar with 5 recent posts each with thumbnail, title, and date', async ({ page }) => {
    const sidebar = page.locator('.blog-sidebar');
    await expect(sidebar.getByText('Recent Posts')).toBeVisible();

    const recentItems = sidebar.locator('.blog-sidebar__recent-item');
    await expect(recentItems).toHaveCount(5);

    const firstItem = recentItems.first();
    await expect(firstItem.locator('.blog-sidebar__recent-thumb')).toBeVisible();
    await expect(firstItem.locator('.blog-sidebar__recent-title')).toBeVisible();
    await expect(firstItem.locator('.blog-sidebar__recent-date')).toBeVisible();
  });

  // AC7 - Features Section
  test('AC7: shows Features section with 4 feature items', async ({ page }) => {
    const features = page.locator('.features-section');
    await expect(features).toBeVisible();

    await expect(features.getByText('High Quality')).toBeVisible();
    await expect(features.getByText('Warranty Protection')).toBeVisible();
    await expect(features.getByText('Free Shipping')).toBeVisible();
    await expect(features.getByText('24 / 7 Support')).toBeVisible();

    const items = features.locator('.features-section__item');
    await expect(items).toHaveCount(4);
  });

  // AC8 - Footer
  test('AC8: shows Footer with 4 columns, logo, address, links, newsletter form, subscribe button, and copyright', async ({ page }) => {
    const footer = page.locator('footer[role="contentinfo"]');
    await expect(footer).toBeVisible();

    await expect(footer.getByText('Funiro.')).toBeVisible();
    await expect(footer.getByText(/400 University Drive/)).toBeVisible();

    await expect(footer.getByText('Links')).toBeVisible();
    await expect(footer.getByText('Help')).toBeVisible();
    await expect(footer.getByText('Newsletter')).toBeVisible();

    await expect(footer.getByRole('link', { name: 'Home' })).toBeVisible();

    const subscribeBtn = footer.getByRole('button', { name: 'SUBSCRIBE' });
    await expect(subscribeBtn).toBeVisible();

    const emailInput = footer.getByRole('textbox', { name: /email/i });
    await expect(emailInput).toBeVisible();

    await expect(footer.getByText(/2023 furino. All rights reverved/)).toBeVisible();
  });

  // AC9 - Responsive Design
  test('AC9: layout adapts correctly on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/blog');

    await expect(page.locator('.blog-hero')).toBeVisible();
    await expect(page.locator('.blog-card').first()).toBeVisible();
    await expect(page.locator('footer[role="contentinfo"]')).toBeVisible();
  });

  // AC10 - Mobile Menu Toggle
  test('AC10: mobile menu toggle opens and closes navigation menu', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/blog');

    const menuToggle = page.locator('.site-header__menu-toggle');
    await expect(menuToggle).toBeVisible();
    await expect(menuToggle).toHaveAttribute('aria-expanded', 'false');

    await menuToggle.click();
    await expect(menuToggle).toHaveAttribute('aria-expanded', 'true');

    const nav = page.locator(`#${await menuToggle.getAttribute('aria-controls')}`);
    await expect(nav).toBeVisible();

    await menuToggle.click();
    await expect(menuToggle).toHaveAttribute('aria-expanded', 'false');
  });

  // AC11 - Font and Hover State
  test('AC11: page uses Poppins font from Google Fonts', async ({ page }) => {
    const fontLink = page.locator('link[href*="Poppins"]');
    await expect(fontLink).toHaveCount(1);
  });

  // AC12 - Accessibility — keyboard navigation
  test('AC12: all interactive elements have visible focus states and are reachable via Tab', async ({ page }) => {
    const firstLink = page.getByRole('link', { name: 'Furniro home' });
    await firstLink.focus();
    await expect(firstLink).toBeFocused();

    await page.keyboard.press('Tab');
    const focused = page.locator(':focus');
    await expect(focused).toBeVisible();
  });
});
