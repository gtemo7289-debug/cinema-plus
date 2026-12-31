
export default async function handler(req, res) {
  try {
    const apiKey = process.env.TMDB_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "مفتاح TMDB غير موجود في إعدادات الموقع"
      });
    }

    const type = req.query.type === "series" ? "tv" : "movie";
    const page = Math.max(1, Number(req.query.page) || 1);

    const url = new URL(
      `https://api.themoviedb.org/3/discover/${type}`
    );

    url.searchParams.set("api_key", apiKey);
    url.searchParams.set("language", "ar");
    url.searchParams.set("with_origin_country", "EG");
    url.searchParams.set("sort_by", "popularity.desc");
    url.searchParams.set("include_adult", "false");
    url.searchParams.set("page", String(page));

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("تعذر جلب بيانات TMDB");
    }

    const data = await response.json();

    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");

    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({
      error: error.message
    });
  }
}
