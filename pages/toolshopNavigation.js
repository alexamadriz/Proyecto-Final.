const TOOLSHOP_ORIGIN = process.env.TOOLSHOP_BASE_URL || 'https://practicesoftwaretesting.com';

export async function navigateToolshop(page, path) {
  const url = new URL(path, TOOLSHOP_ORIGIN).toString();
  return page.goto(url, { waitUntil: 'domcontentloaded' });
}
