type CookieSpec = {
  name: string;
  value: string;
  httpOnly: "HttpOnly" | "";
  secure: "Secure" | "";
  sameSite: "" | "None" | "Lax" | "Strict";
  path: string;
};

export const createCookies = () => {
  const sameSiteOptions: CookieSpec["sameSite"][] = ["", "None", "Lax", "Strict"];
  const secureOptions: CookieSpec["secure"][] = ["", "Secure"];
  const httpOnlyOptions: CookieSpec["httpOnly"][] = ["", "HttpOnly"];

  const cookies = sameSiteOptions.reduce<CookieSpec[]>(
    (cookieList, sameSiteOption) => {
      const cookie = { sameSite: sameSiteOption };
      const cookieCombos = secureOptions.flatMap((secureOption) => {
        return httpOnlyOptions.map((httpOnlyOption) => {
          const cookieName = `${(sameSiteOption == "") ? "ImplicictLax": sameSiteOption}${httpOnlyOption}${secureOption}`;
          return {
            ...cookie,
            name: cookieName,
            value: sameSiteOption,
            httpOnly: httpOnlyOption,
            secure: secureOption,
            path: "/"
          };
        });
      });
      return cookieList.concat(cookieCombos);
    },
    []
  );

  return cookies;
};

export const cookieSpecAsHeader = (cs: CookieSpec) => {
  return `${cs.name}=${cs.value}; SameSite=${cs.sameSite};${cs.httpOnly ? ` ${cs.httpOnly};` : ""}${cs.secure ? ` ${cs.secure};` : ""}`.trimEnd();
};

// console.log(createCookies().map(cookieSpecAsHeader));
