import { createCookies, cookieSpecAsHeader } from "./cookies";

export default {
  async fetch(request): Promise<Response> {
    const headers = new Headers();
    headers.append("Content-Type", "text/html");

    const cookieList = createCookies();
    cookieList.forEach((c) => {
      headers.append("Set-Cookie", cookieSpecAsHeader(c));
    });

    const response = new Response(
      '<!doctype html><html><body style="display: grid; grid-template-rows: 1; grid-template-columns: 1; justify-content: center;"><p>Have some cookies!</p></body></html>',
      {
        headers,
        status: 200,
      }
    );

    return response;
  },
};
