import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

type RecipeFull = {
  id: number;
  name: string;
  image: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  difficulty: string;
  cuisine: string;
  mealType: string[];
  caloriesPerServing: number;
  rating: number;
  tags: string[];
};

export default function DetailPage() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState<RecipeFull | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch(`https://dummyjson.com/recipes/${id}`);
        const data = await res.json();
        if (!cancelled) setRecipe(data || null);
      } catch (e) {
        console.error(e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) return <div className="container">로딩중...</div>;
  if (!recipe)
    return (
      <div className="container">
        레시피를 찾을 수 없습니다.
        <div style={{ marginTop: 12 }}>
          <Link to="/">메인으로 돌아가기</Link>
        </div>
      </div>
    );

  const totalTime = (recipe.prepTimeMinutes || 0) + (recipe.cookTimeMinutes || 0);

  return (
    <div className="container detail-page">
      <div className="detail-top">
        <div className="detail-image-wrap">
          {recipe.image ? <img src={recipe.image} alt={recipe.name} /> : <div className="thumb" />}
        </div>
        <div className="detail-info">
          <h2>{recipe.name}</h2>
          <div className="right-difficulty">{recipe.difficulty}</div>
          <div className="meta">총 요리시간 {totalTime}분</div>
          <div className="meta">준비시간 {recipe.prepTimeMinutes || 0}분</div>
          <div className="meta">조리시간 {recipe.cookTimeMinutes || 0}분</div>
          <div className="tags" style={{ marginTop: 8 }}>
            {(recipe.tags || []).slice(0, 3).map((t) => (
              <span className="tag" key={t}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <section className="section">
        <h3>재료</h3>
        <div className="box">{recipe.ingredients.join(", ")}</div>
      </section>

      <section className="section">
        <h3>레시피</h3>
        <ol>
          {recipe.instructions.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
      </section>

      <section className="section small">
        <h3>요리 정보</h3>
        <p>유형: {recipe.cuisine || "-"}</p>
        <p>음식 특징: {recipe.mealType.join(", ")}</p>
        <p>칼로리: {recipe.caloriesPerServing || "-"}</p>
        <p>별점: {recipe.rating || "-"}</p>
      </section>
    </div>
  );
}
