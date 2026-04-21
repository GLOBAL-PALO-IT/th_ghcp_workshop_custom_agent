import { test, expect } from '@playwright/test';

test.describe('ECS-14 — Furniro Blog', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  // ─── AC1: Header ──────────────────────────────────────────────────────────
  test('site header has role banner', async ({ page }) => {
    await expect(page.getByRole('banner')).toBeVisible();
  });

  test('logo and brand name PALO are visible in header', async ({ page }) => {
    const header = page.getByRole('banner');
    await expect(header).toContainText('PALO');
  });

  test('navigation links Home Shop About Contact are present', async ({ page }) => {
    const nav = page.getByRole('navigation', { name: 'Main navigation' });
    await expect(nav.getByRole('link', { name: 'Home' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Shop' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'About' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Contact' })).toBeVisible();
  });

  test('menu toggle has aria-controls and aria-expanded attributes', async ({ page }) => {
    const toggle = page.locator('.blog-header__menu-toggle');
    await expect(toggle).toHaveAttribute('aria-controls', 'main-menu');
    await expect(toggle).toHaveAttribute('aria-expanded');
  });

  // ─── AC2: Hero Section ───────────────────────────────────────────────────
  test('hero section is present with Blog heading', async ({ page }) => {
    const hero = page.getByRole('region', { name: 'Blog hero section' });
    await expect(hero).toBeVisible();
    await expect(page.getByRole('heading', { level: 1, name: 'Blog' })).toBeVisible();
  });

  test('hero section shows breadcrumb Home / Blog', async ({ page }) => {
    const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' });
    await expect(breadcrumb).toBeVisible();
    await expect(breadcrumb.getByRole('link', { name: 'Home' })).toBeVisible();
    await expect(breadcrumb.getByText('Blog').first()).toBeVisible();
  });

  // ─── AC3: Blog Posts ─────────────────────────────────────────────────────
  test('section displays 3 blog posts', async ({ page }) => {
    const posts = page.locator('article.blog-post-card');
    await expect(posts).toHaveCount(3);
  });

  test('each post has a title', async ({ page }) => {
    const titles = page.locator('.blog-post-card__title');
    await expect(titles).toHaveCount(3);
    for (let i = 0; i < 3; i++) {
      await expect(titles.nth(i)).not.toBeEmpty();
    }
  });

  test('each post has a cover image', async ({ page }) => {
    const images = page.locator('.blog-post-card__image');
    await expect(images).toHaveCount(3);
  });

  test('each post shows meta info Author Category Date', async ({ page }) => {
    const firstPost = page.locator('article.blog-post-card').first();
    const meta = firstPost.locator('.blog-post-card__meta');
    await expect(meta).toContainText('Admin');
    await expect(meta.locator('.blog-post-card__meta-item')).toHaveCount(3);
  });

  test('each post has a clickable Read more link', async ({ page }) => {
    const readMoreLinks = page.locator('.blog-post-card__read-more');
    await expect(readMoreLinks).toHaveCount(3);
    for (let i = 0; i < 3; i++) {
      await expect(readMoreLinks.nth(i)).toBeVisible();
      await expect(readMoreLinks.nth(i)).toHaveAttribute('href');
    }
  });

  // ─── AC4: Pagination ─────────────────────────────────────────────────────
  test('pagination shows pages 1 2 3 and Next', async ({ page }) => {
    const pagination = page.getByRole('navigation', { name: 'Blog pagination' });
    await expect(pagination).toBeVisible();
    await expect(pagination.getByRole('button', { name: 'Page 1' })).toBeVisible();
    await expect(pagination.getByRole('button', { name: 'Page 2' })).toBeVisible();
    await expect(pagination.getByRole('button', { name: 'Page 3' })).toBeVisible();
    await expect(pagination.getByRole('button', { name: 'หน้าถัดไป' })).toBeVisible();
  });

  test('page 1 has is-active class', async ({ page }) => {
    const page1Btn = page.locator('.blog-pagination__btn.is-active');
    await expect(page1Btn).toBeVisible();
    await expect(page1Btn).toContainText('1');
  });

  // ─── AC5: Categories Sidebar ─────────────────────────────────────────────
  test('sidebar shows 5 categories', async ({ page }) => {
    const categories = page.locator('.blog-sidebar__category-item');
    await expect(categories).toHaveCount(5);
  });

  test('categories include Crafts Design Handmade Interior Wood', async ({ page }) => {
    const sidebar = page.locator('.blog-sidebar');
    await expect(sidebar).toContainText('Crafts');
    await expect(sidebar).toContainText('Design');
    await expect(sidebar).toContainText('Handmade');
    await expect(sidebar).toContainText('Interior');
    await expect(sidebar).toContainText('Wood');
  });

  // ─── AC6: Recent Posts Sidebar ───────────────────────────────────────────
  test('sidebar shows 5 recent posts with thumbnail title and date', async ({ page }) => {
    const recentPosts = page.locator('.blog-sidebar__recent-post');
    await expect(recentPosts).toHaveCount(5);

    const firstPost = recentPosts.first();
    await expect(firstPost.locator('.blog-sidebar__recent-post-thumb')).toBeVisible();
    await expect(firstPost.locator('.blog-sidebar__recent-post-title')).not.toBeEmpty();
    await expect(firstPost.locator('.blog-sidebar__recent-post-date')).not.toBeEmpty();
  });

  // ─── AC7: Features Section ────────────────────────────────────────────────
  test('features section shows 4 feature items', async ({ page }) => {
    const features = page.locator('.blog-features__item');
    await expect(features).toHaveCount(4);
  });

  test('displays High Quality feature', async ({ page }) => {
    await expect(page.locator('.blog-features')).toContainText('High Quality');
  });

  test('displays Warranty Protection feature', async ({ page }) => {
    await expect(page.locator('.blog-features')).toContainText('Warranty Protection');
  });

  test('displays Free Shipping feature', async ({ page }) => {
    await expect(page.locator('.blog-features')).toContainText('Free Shipping');
  });

  test('displays 24 7 Support feature', async ({ page }) => {
    await expect(page.locator('.blog-features')).toContainText('24 / 7 Support');
  });

  // ─── AC8: Footer ─────────────────────────────────────────────────────────
  test('footer has role contentinfo', async ({ page }) => {
    await expect(page.getByRole('contentinfo')).toBeVisible();
  });

  test('shows Logo PALO in footer', async ({ page }) => {
    const footer = page.getByRole('contentinfo');
    await expect(footer).toContainText('PALO');
  });

  test('footer links are clickable', async ({ page }) => {
    const footer = page.getByRole('contentinfo');
    const links = footer.locator('.blog-footer__link');
    const count = await links.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      await expect(links.nth(i)).toHaveAttribute('href');
    }
  });

  test('newsletter email input is present', async ({ page }) => {
    const emailInput = page.locator('.blog-footer__email-input');
    await expect(emailInput).toBeVisible();
    await expect(emailInput).toHaveAttribute('type', 'email');
  });

  test('SUBSCRIBE button is clickable', async ({ page }) => {
    const subscribeBtn = page.locator('.blog-footer__subscribe-btn');
    await expect(subscribeBtn).toBeVisible();
    await expect(subscribeBtn).toContainText('SUBSCRIBE');
    await subscribeBtn.click();
  });

  test('footer section shows copyright text', async ({ page }) => {
    const footer = page.getByRole('contentinfo');
    await expect(footer).toContainText('2023 furino. All rights reverved');
  });

  // ─── AC9: Responsive Design ───────────────────────────────────────────────
  test('no layout issues on mobile 375px', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    const body = page.locator('body');
    const bodyWidth = await body.evaluate((el) => el.scrollWidth);
    expect(bodyWidth).toBeLessThanOrEqual(375 + 10);
  });

  test('no layout issues on tablet 768px', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/');
    const body = page.locator('body');
    const bodyWidth = await body.evaluate((el) => el.scrollWidth);
    expect(bodyWidth).toBeLessThanOrEqual(768 + 10);
  });

  // ─── AC10: Mobile Menu Toggle ──────────────────────────────────────────────
  test('mobile menu toggle opens and closes nav with aria-expanded attributes', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');

    const toggle = page.getByRole('button', { name: 'Toggle navigation menu' });
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');

    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#main-menu')).toBeVisible();

    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  // ─── AC11: Font Declaration ──────────────────────────────────────────────
  test('Poppins font is declared in the page', async ({ page }) => {
    const fontLink = page.locator('link[rel="stylesheet"][href*="Poppins"]');
    await expect(fontLink).toHaveCount(1);
  });

  // ─── AC12 : main content area is present ─────────────────────────────────
  test('main content area is present', async ({ page }) => {
    await expect(page.getByRole('main')).toBeVisible();
  });
});
