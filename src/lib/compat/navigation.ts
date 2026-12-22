import { useEffect, useState } from "react";

export function usePathname(): string {
  const [pathname, setPathname] = useState(() =>
    typeof window !== "undefined" ? window.location.pathname : "/",
  );

  useEffect(() => {
    const sync = () => setPathname(window.location.pathname);
    sync();
    window.addEventListener("popstate", sync);
    document.addEventListener("astro:after-swap", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      document.removeEventListener("astro:after-swap", sync);
    };
  }, []);

  return pathname;
}

export function useSearchParams(): URLSearchParams {
  if (typeof window === "undefined") return new URLSearchParams();
  return new URLSearchParams(window.location.search);
}

export function useRouter() {
  return {
    push: (url: string, _options?: { scroll?: boolean }) => {
      if (typeof window !== "undefined") window.location.href = url;
    },
    replace: (url: string, _options?: { scroll?: boolean }) => {
      if (typeof window !== "undefined") window.history.replaceState({}, "", url);
    },
    refresh: () => {
      if (typeof window !== "undefined") window.location.reload();
    },
  };
}
