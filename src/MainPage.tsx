import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

type Recipe = {
  id: number;
  name: string;
  image?: string;
  difficulty?: string;
  tags?: string[];
};

export default function MainPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialPage = parseInt(searchParams.get("page") || "1", 10);
  const [page, setPage] = useState<number>(initialPage || 1);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    setPage(initialPage || 1);
  }, [initialPage]);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoading(true);
      try {
        const skip = (page - 1) * 12;
        const res = await fetch(
          `https://dummyjson.com/recipes?limit=12&skip=${skip}`,
          { signal: controller.signal }
        );
        const data = await res.json();
        setRecipes(data.recipes || []);
        setTotal(data.total || 0);
      } catch (e) {
        if (e instanceof Error && e.name !== "AbortError") console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, [page]);

  const totalPages = Math.max(1, Math.ceil(total / 12));

  function goTo(p: number) {
    setPage(p);
    setSearchParams({ page: String(p) });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="container">
      <div className="cards-grid">
        {loading
          ? Array.from({ length: 12 }).map((_, i) => (
              <div className="card placeholder" key={i}>
                <div className="thumb" />
                <div className="card-body">
                  <div className="title-line" />
                  <div className="tag-line" />
                </div>
              </div>
            ))
          : recipes.map((r) => (
              <Link to={`/recipe/${r.id}`} className="card" key={r.id}>
                <div className="thumb-wrap">
                  {r.image ? (
                    <img src={r.image} alt={r.name} />
                  ) : (
                    <div className="thumb" />
                  )}
                </div>
                <div className="card-body">
                  <h3 className="card-title">{r.name}</h3>
                  <div className="right-difficulty">{r.difficulty}</div>
                  <div className="tags">
                    {(r.tags || []).slice(0, 3).map((t) => (
                      <span className="tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
      </div>

      <div className="pagination">
        <button className="page-btn" onClick={() => goTo(Math.max(1, page - 1))} disabled={page <= 1}>
          이전
        </button>

        {Array.from({ length: totalPages }).map((_, i) => {
          const p = i + 1;
          return (
            <button
              key={p}
              className={`page-btn ${p === page ? "active" : ""}`}
              onClick={() => goTo(p)}
            >
              {p}
            </button>
          );
        })}

        <button
          className="page-btn"
          onClick={() => goTo(Math.min(totalPages, page + 1))}
          disabled={page >= totalPages}
        >
          다음
        </button>
      </div>
    </div>
  );
}
