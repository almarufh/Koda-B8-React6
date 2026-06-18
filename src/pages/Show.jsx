import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router';

export default function Show() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    fetch('/db/db.json')
      .then(res => res.json())
      .then(data => {
        const found = data.find(item => item.slug === slug);
        setArticle(found);
      });
  }, [slug]);

  if (!article) return <div className="text-center py-20">Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <img src={article.banner.img} alt={article.banner.alt} className="w-full mb-6" />
      <h1 className="text-4xl font-bold text-gray-900">{article.tittle}</h1>
      <p className="text-gray-500 mt-2">By {article.author} • {article.updated}</p>
      <div className="mt-8 text-lg leading-relaxed whitespace-pre-line">
        {article.body}
      </div>
    </div>
  );
}