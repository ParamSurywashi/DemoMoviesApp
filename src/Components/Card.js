import "../App.css";

function Card({ data }){

 console.log(data.title);

  const imageBaseUrl = "https://image.tmdb.org/t/p/w500";
    return (
    <div className="card">
      <h2>{data.title}</h2>
      <img src={imageBaseUrl + data.poster_path} alt={data.title} />
      <p>Release Date: {data.release_date}</p>
      <p>{data.overview}</p>
    </div>
  );
};

export default Card;