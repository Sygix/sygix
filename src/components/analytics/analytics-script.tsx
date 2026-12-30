import { site } from "@config/site";
import { version } from "@config/version";
import { isIpfs } from "@lib/ipfs";

type Payload = { url?: string };

function shareIpfsPaths() {
  Object.assign(window, {
    normalizeIpfsUrl(_type: string, payload: Payload) {
      if (!payload.url) return payload;
      const url = new URL(payload.url, location.href);
      const path = url.pathname.replace(/^\/ip[fn]s\/[^/]+/, "").replace(/\/$/, "");
      url.pathname = path || "/";
      return { ...payload, url: url.href };
    },
  });
}

export function AnalyticsScript() {
  const src = process.env.UMAMI_SCRIPT_URL;
  const websiteId = process.env.UMAMI_WEBSITE_ID;
  if (!src || !websiteId) return null;

  return (
    <>
      {isIpfs && <script>{`(${shareIpfsPaths.toString()})()`}</script>}
      <script
        defer
        src={src}
        data-website-id={websiteId}
        data-tag={`${isIpfs ? "ipfs" : "web"} ${version}`}
        data-domains={isIpfs ? undefined : site.url.hostname}
        data-before-send={isIpfs ? "normalizeIpfsUrl" : undefined}
        data-exclude-hash="true"
        data-performance="true"
        data-errors="true"
        data-release={version}
        data-environment={isIpfs ? "ipfs" : "web"}
      />
    </>
  );
}
