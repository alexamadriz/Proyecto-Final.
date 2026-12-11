const TOOLSHOP_ORIGIN = process.env.TOOLSHOP_BASE_URL || 'https://practicesoftwaretesting.com';

function pagePath(url) {
  try {
    return new URL(url).pathname;
  } catch {
    return String(url);
  }
}

function isToolshopHost(hostname) {
  const configuredHost = new URL(TOOLSHOP_ORIGIN).hostname;
  return (
    hostname === configuredHost ||
    hostname === 'practicesoftwaretesting.com' ||
    hostname.endsWith('.practicesoftwaretesting.com')
  );
}

export async function navigateToolshop(page, path) {
  const url = new URL(path, TOOLSHOP_ORIGIN).toString();
  const failedRequests = [];
  const failedResponses = [];
  const pageErrors = [];

  if (process.env.CI) {
    page.on('requestfailed', (request) => {
      const requestUrl = new URL(request.url());
      if (isToolshopHost(requestUrl.hostname)) {
        failedRequests.push({
          method: request.method(),
          path: requestUrl.pathname,
          error: request.failure()
        });
      }
    });

    page.on('response', (response) => {
      const responseUrl = new URL(response.url());
      if (
        response.status() >= 400 &&
        isToolshopHost(responseUrl.hostname)
      ) {
        failedResponses.push({
          path: responseUrl.pathname,
          status: response.status()
        });
      }
    });

    page.on('pageerror', (error) => {
      pageErrors.push(error.message.slice(0, 200));
    });
  }

  let response;
  try {
    response = await page.goto(url, { waitUntil: 'domcontentloaded' });
  } catch (error) {
    if (process.env.CI) {
      console.error(
        `[Toolshop diagnostic] ${JSON.stringify({
          requestedPath: path,
          finalUrl: pagePath(page.url()),
          navigationError: error.message
        })}`
      );
    }
    throw error;
  }

  if (process.env.CI) {
    const title = await page.title().catch(() => '<unavailable>');
    const body = await page
      .locator('body')
      .innerText({ timeout: 3000 })
      .catch((error) => `<body unavailable: ${error.message}>`);

    console.log(
      `[Toolshop diagnostic] ${JSON.stringify({
        requestedPath: path,
        status: response?.status() ?? null,
        finalUrl: pagePath(page.url()),
        title,
        bodyExcerpt: body.replace(/\s+/g, ' ').slice(0, 400),
        failedRequests,
        failedResponses,
        pageErrors
      })}`
    );
  }

  return response;
}
