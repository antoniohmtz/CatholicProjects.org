import {
  canonicalAppRedirectUrl,
  isAppHost,
  LEGACY_PATH_REDIRECTS,
  legacyRedirectDestination,
} from "../lib/legacyRedirects";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

assert(legacyRedirectDestination("/resources") === "/printables", "resources hub should redirect to printables");
assert(
  legacyRedirectDestination("/resources/st-augustine-mini-stand-up-saint") ===
    "/printables/saints/st-augustine-coloring-wks",
  "Augustine stand-up sheet should redirect to the coloring page",
);
assert(
  legacyRedirectDestination("/resources/st-joseph-worksheet") === "/printables/saints",
  "Joseph worksheet should redirect to the saints category",
);
assert(
  legacyRedirectDestination("/resources/mary-mother-of-god-worksheet") === "/printables/saints",
  "Mary worksheet should redirect to the saints category",
);
assert(
  legacyRedirectDestination("/resources/our-lady-of-guadalupe-worksheet") === "/printables/saints",
  "Guadalupe worksheet should redirect to the saints category",
);
assert(
  legacyRedirectDestination("/catholic-saint-stories") === "/catholic-saint-stories/saints",
  "saint stories index should redirect to the saints hub",
);
assert(legacyRedirectDestination("/catholic-saint-stories/") === "/catholic-saint-stories/saints", "trailing slash should still match");
assert(legacyRedirectDestination("/catholic-saint-stories/saints") === null, "saints hub must not redirect");
assert(legacyRedirectDestination("/catholic-saint-stories/santos") === null, "santos hub must not redirect");
assert(legacyRedirectDestination("/catholic-saint-stories/support") === null, "support must not redirect");
assert(legacyRedirectDestination("/catholic-saint-stories/apoyo") === null, "apoyo must not redirect");
assert(
  legacyRedirectDestination("/catholic-saint-stories/saints/francis-of-assisi") === null,
  "saint story pages must not redirect",
);
assert(
  legacyRedirectDestination("/catholic-saint-stories/santos/san-francisco-de-asis") === null,
  "Spanish saint story pages must not redirect",
);
assert(legacyRedirectDestination("/about-us") === "/#mission", "about-us should redirect to the mission section");
assert(legacyRedirectDestination("/printables") === null, "printables hub should stay put");

assert(isAppHost("app.catholicprojects.org"), "app host should match");
assert(isAppHost("app.catholicprojects.org:443"), "app host with port should match");
assert(!isAppHost("www.catholicprojects.org"), "www host should not match");
assert(
  canonicalAppRedirectUrl("/catholic-saint-stories/apoyo", "?x=1") ===
    "https://www.catholicprojects.org/catholic-saint-stories/apoyo?x=1",
  "app host redirect should keep the path and query",
);

assert(LEGACY_PATH_REDIRECTS.length === 7, "legacy redirect list should stay complete");

console.log("seo redirect checks passed");
