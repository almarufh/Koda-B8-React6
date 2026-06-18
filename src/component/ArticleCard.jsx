const ArticleCard = ({ data }) => {
  return (
    <article className="mb-12 p-6 bg-white border border-gray-200 rounded-xl shadow-sm transition-transform hover:shadow-md">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center font-bold text-blue-600">
          {data.author.charAt(0)}
        </div>
        <div>
          <h4 className="font-semibold text-gray-900">{data.author}</h4>
          <p className="text-xs text-gray-500">{data.updated}</p>
        </div>
      </div>

      <h2 className="text-3xl font-extrabold text-gray-900 mb-6">{data.tittle}</h2>

      {data.banner && (
        <img 
          src={data.banner.img} 
          alt={data.banner.alt} 
          className="w-full h-auto rounded-lg mb-6"
        />
      )}

      <div className="text-lg text-gray-700 leading-relaxed whitespace-pre-line">
        {data.body}
      </div>
    </article>
  );
};

export default ArticleCard;