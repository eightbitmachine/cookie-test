import { env } from "cloudflare:workers";
import { createCookies, cookieSpecAsHeader } from "./cookies";

const handleCookies = (options: {status: number, location: string}) => {
  const headers = new Headers();
  headers.append("Content-Type", "text/html");

  if ([300, 301, 302, 307, 308].includes(options.status) && options.location != "") {
    headers.append("Location", options.location)
  }

  const cookieList = createCookies();
  cookieList.forEach((c) => {
    headers.append("Set-Cookie", cookieSpecAsHeader(c));
  });

  const htmlContent = "<!doctype html><html><body><p>Sent you some cookies!</p></body></html>";

  const response = new Response(
    htmlContent,
    { headers, status: options.status || 200}
  );

  return response;
};

export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/cookies") && request.method.toLowerCase() == "post") {
      const formData = (await request.formData())
      const status = formData.get("status") as string;
      const location = formData.get("location") as string;
      return handleCookies({ status: parseInt(status), location});
    }

    return env.ASSETS.fetch(request);

  },
};
