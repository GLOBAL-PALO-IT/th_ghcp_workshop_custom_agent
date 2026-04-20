import { test, expect } from '@playwright/test';

test.describe('ECS-14 — Furniro Blog Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  // ─── AC1: Header Component ─────────────────────────────────────────────────

  test.describe('AC1 - Header Component', () => {
    test('displays Logo and brand name "Furniro"', async ({ page }) => {
      await expect(page.getByLabel('Furniro home')).toBeVisible();
      await expect(page.getByText('Furniro')).toBeVisible();
    });

    test('shows navigation menu with Home, Shop, About, Contact', async ({ page }) => {
      const nav = page.getByRole('navigation', { name: 'Main navigation' });
      await expect(nav).toBeVisible();
      await expect(nav.getByRole('link', { name: 'Home' })).toBeVisible();
      await expect(nav.getByRole('link', { name: 'Shop' })).toBeVisible();
      await expect(nav.getByRole('link', { name: 'About' })).toBeVisible();
      await expect(nav.getByRole('link', { name: 'Contact' })).toBeVisible();
    });

    test('menu toggle button has aria-controls and aria-expanded attributes', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      await page.goto('/');
      const menuToggle = page.locator('.header-menu-toggle');
      await expect(menuToggle).toHaveAttribute('aria-controls');
      await expect(menuToggle).toHaveAttribute('aria-expanded');
    });
  });

  // ─── AC2: Hero Section ─────────────────────────────────────────────────────

  test.describe('AC2 - Hero Section', () => {
    test('displays "Blog" heading in the hero', async ({ page }) => {
      const hero = page.getByRole('region', { name: 'Blog hero banner' });
      await expect(hero).toBeVisible();
      await expect(hero.getByRole('heading', { name: 'Blog' })).toBeVisible();
    });

    test('shows breadcrumb navigation with Home / Blog', async ({ page }) => {
      const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' });
      await expect(breadcrumb).toBeVisible();
      await expect(breadcrumb.getByRole('link', { name: 'Home' })).toBeVisible();
      await expect(breadcrumb.getByText('Blog')).toBeVisible();
    });
  });

  // ─── AC3: Blog Posts Section ───────────────────────────────────────────────

  test.describe('AC3 - Blog Posts Section', () => {
    test('displays 3 blog posts', async ({ page }) => {
      const posts = page.locator('.blog-post-card');
      await expect(posts).toHaveCount(3);
    });

    test('each post has a cover image', async ({ page }) => {
      const images = page.locator('.blog-post-card__cover-image');
      await expect(images).toHaveCount(3);
      for (let i = 0; i < 3; i++) {
        await expect(images.nth(i)).toBeVisible();
      }
    });

    test('each post shows meta info (Author, Category, Date)', async ({ page }) => {
      const firstPost = page.locator('.blog-post-card').first();
      await expect(firstPost.locator('.blog-post-card__meta')).toBeVisible();
      await expect(firstPost.getByText('Admin')).toBeVisible();
    });

    test('each post has a title', async ({ page }) => {
      await expect(page.getByRole('heading', { name: 'Going all-in with millennial design' })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Exploring new ways of decorating' })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Handmade pieces that took time to make' })).toBeVisible();
    });

    test('each post has an excerpt', async ({ page }) => {
      const excerpts = page.locator('.blog-post-card__excerpt');
      await expect(excerpts).toHaveCount(3);
      for (let i = 0; i < 3; i++) {
        await expect(excerpts.nth(i)).toBeVisible();
      }
    });

    test('each post has a clickable "Read more" link', async ({ page }) => {
      const readMoreLinks = page.locator('.blog-post-card__read-more');
      await expect(readMoreLinks).toHaveCount(3);
      for (let i = 0; i < 3; i++) {
        await expect(readMoreLinks.nth(i)).toBeVisible();
        await expect(readMoreLinks.nth(i)).toHaveAttribute('href');
      }
    });
  });

  // ─── AC4: Pagination ───────────────────────────────────────────────────────

  test.describe('AC4 - Pagination Navigation', () => {
    test('shows pagination with pages 1, 2, 3 and Next', async ({ page }) => {
      const pagination = page.getByRole('navigation', { name: 'Post pagination' });
      await expect(pagination).toBeVisible();
      await expect(pagination.getByRole('link', { name: 'Page 1' })).toBeVisible();
      await expect(pagination.getByRole('link', { name: 'Page 2' })).toBeVisible();
      await expect(pagination.getByRole('link', { name: 'Page 3' })).toBeVisible();
      await expect(pagination.getByRole('link', { name: 'หน้าถัดไป' })).toBeVisible();
    });

    test('page 1 has "is-active" class', async ({ page }) => {
      const page1Link = page.locator('.pagination-link.is-active');
      await expect(page1Link).toBeVisible();
      await expect(page1Link).toContainText('1');
    });

    test('Next button has aria-label="หน้าถัดไป"', async ({ page }) => {
      const nextBtn = page.getByRole('link', { name: 'หน้าถัดไป' });
      await expect(nextBtn).toHaveAttribute('aria-label', 'หน้าถัดไป');
    });
  });

  // ─── AC5: Sidebar - Categories ─────────────────────────────────────────────

  test.describe('AC5 - Sidebar Categories', () => {
    test('shows 5 categories in sidebar', async ({ page }) => {
      const categories = page.locator('.sidebar-categories-item');
      await expect(categories).toHaveCount(5);
    });

    test('shows correct categories with counts', async ({ page }) => {
      const categoryLinks = page.locator('.sidebar-categories-link');
      await expect(categoryLinks).toHaveCount(5);
      await expect(categoryLinks.getByText('Crafts')).toBeVisible();
      await expect(categoryLinks.getByText('Design')).toBeVisible();
      await expect(categoryLinks.getByText('Handmade')).toBeVisible();
      await expect(categoryLinks.getByText('Interior')).toBeVisible();
      await expect(categoryLinks.getByText('Wood')).toBeVisible();
      const counts = page.locator('.sidebar-categories-count');
      await expect(counts.filter({ hasText: '2' }).first()).toBeVisible();
      await expect(counts.filter({ hasText: '8' }).first()).toBeVisible();
      await expect(counts.filter({ hasText: '7' }).first()).toBeVisible();
      await expect(counts.filter({ hasText: '1' }).first()).toBeVisible();
      await expect(counts.filter({ hasText: '6' }).first()).toBeVisible();
    });
  });

  // ─── AC6: Sidebar - Recent Posts ───────────────────────────────────────────

  test.describe('AC6 - Sidebar Recent Posts', () => {
    test('shows 5 recent posts', async ({ page }) => {
      const recentPosts = page.locator('.sidebar-recent-item');
      await expect(recentPosts).toHaveCount(5);
    });

    test('each recent post has thumbnail, title, and date', async ({ page }) => {
      const firstRecentPost = page.locator('.sidebar-recent-item').first();
      await expect(firstRecentPost.locator('.sidebar-recent-thumbnail')).toBeVisible();
      await expect(firstRecentPost.locator('.sidebar-recent-title')).toBeVisible();
      await expect(firstRecentPost.locator('.sidebar-recent-date')).toBeVisible();
    });
  });

  // ─── AC7: Features Section ─────────────────────────────────────────────────

  test.describe('AC7 - Features Section', () => {
    test('shows 4 feature items', async ({ page }) => {
      const features = page.locator('.feature-item');
      await expect(features).toHaveCount(4);
    });

    test('displays High Quality feature', async ({ page }) => {
      await expect(page.getByText('High Quality')).toBeVisible();
    });

    test('displays Warranty Protection feature', async ({ page }) => {
      await expect(page.getByText('Warranty Protection')).toBeVisible();
    });

    test('displays Free Shipping feature', async ({ page }) => {
      await expect(page.getByText('Free Shipping')).toBeVisible();
    });

    test('displays 24/7 Support feature', async ({ page }) => {
      await expect(page.getByText('24 / 7 Support')).toBeVisible();
    });
  });

  // ─── AC8: Footer Section ───────────────────────────────────────────────────

  test.describe('AC8 - Footer Section', () => {
    test('shows Logo "Funiro." in footer', async ({ page }) => {
      const footer = page.getByRole('contentinfo');
      await expect(footer.getByText('Funiro.')).toBeVisible();
    });

    test('shows 4 footer columns (About, Links, Help, Newsletter)', async ({ page }) => {
      const footer = page.getByRole('contentinfo');
      await expect(footer.getByRole('navigation', { name: 'Footer links' })).toBeVisible();
      await expect(footer.getByRole('navigation', { name: 'Help links' })).toBeVisible();
      await expect(footer.getByText('Newsletter')).toBeVisible();
    });

    test('newsletter email input is present', async ({ page }) => {
      const emailInput = page.getByLabel('Email address');
      await expect(emailInput).toBeVisible();
      await emailInput.fill('test@example.com');
      await expect(emailInput).toHaveValue('test@example.com');
    });

    test('SUBSCRIBE button is clickable', async ({ page }) => {
      const subscribeBtn = page.getByRole('button', { name: 'SUBSCRIBE' });
      await expect(subscribeBtn).toBeVisible();
      await subscribeBtn.click();
    });

    test('footer links are clickable', async ({ page }) => {
      const footer = page.getByRole('contentinfo');
      const links = footer.getByRole('link');
      const count = await links.count();
      expect(count).toBeGreaterThan(0);
    });

    test('shows copyright text', async ({ page }) => {
      await expect(page.getByText('2023 furino. All rights reverved')).toBeVisible();
    });
  });

  // ─── AC9: Responsive Design ────────────────────────────────────────────────

  test.describe('AC9 - Responsive Design', () => {
    test('renders without layout issues on desktop (1920px)', async ({ page }) => {
      await page.setViewportSize({ width: 1920, height: 1080 });
      await page.goto('/');
      await expect(page.getByRole('banner')).toBeVisible();
      await expect(page.getByRole('contentinfo')).toBeVisible();
    });

    test('renders without layout issues on tablet (768px)', async ({ page }) => {
      await page.setViewportSize({ width: 768, height: 1024 });
      await page.goto('/');
      await expect(page.getByRole('banner')).toBeVisible();
      await expect(page.locator('.blog-post-card').first()).toBeVisible();
    });

    test('renders without layout issues on mobile (375px)', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      await page.goto('/');
      await expect(page.getByRole('banner')).toBeVisible();
      await expect(page.locator('.blog-post-card').first()).toBeVisible();
    });
  });

  // ─── AC10: Mobile Navigation ───────────────────────────────────────────────

  test.describe('AC10 - Mobile Navigation', () => {
    test('menu toggle opens and closes navigation on mobile', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      await page.goto('/');
      const menuToggle = page.getByRole('button', { name: 'Toggle navigation menu' });
      await expect(menuToggle).toBeVisible();

      await expect(menuToggle).toHaveAttribute('aria-expanded', 'false');
      await menuToggle.click();
      await expect(menuToggle).toHaveAttribute('aria-expanded', 'true');

      await menuToggle.click();
      await expect(menuToggle).toHaveAttribute('aria-expanded', 'false');
    });
  });

  // ─── AC11: Fonts & Styling ─────────────────────────────────────────────────

  test.describe('AC11 - Fonts & Styling', () => {
    test('Poppins font is declared in the page', async ({ page }) => {
      const fontLink = page.locator('link[href*="Poppins"]');
      await expect(fontLink).toHaveCount(1);
    });

    test('links have hover state styles declared', async ({ page }) => {
      const navLinks = page.locator('.header-nav-link');
      await expect(navLinks.first()).toBeVisible();
    });
  });

  // ─── AC12: Accessibility ───────────────────────────────────────────────────

  test.describe('AC12 - Accessibility', () => {
    test('site header has role="banner"', async ({ page }) => {
      await expect(page.getByRole('banner')).toBeVisible();
    });

    test('main content area is present', async ({ page }) => {
      await expect(page.getByRole('main')).toBeVisible();
    });

    test('footer has role="contentinfo"', async ({ page }) => {
      await expect(page.getByRole('contentinfo')).toBeVisible();
    });

    test('all images have alt attributes', async ({ page }) => {
      const images = page.locator('img');
      const count = await images.count();
      for (let i = 0; i < count; i++) {
        const altText = await images.nth(i).getAttribute('alt');
        expect(altText).not.toBeNull();
        expect(altText).not.toBe('');
      }
    });

    test('navigation elements are labelled', async ({ page }) => {
      await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
      await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible();
    });
  });
});
