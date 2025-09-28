import ComicCard from "../../components/ComicCard/ComicCard";
import "./Author.scss";

// Mock data
const comics = [
  {
    id: 1,
    title: "One Piece",
    cover: "https://i.imgur.com/1.jpg",
    author: "Oda",
    genres: ["Action", "Adventure"],
  },
];

const Author = () => (
  <div className="author-page container">
    <h1>Tác giả: Oda</h1>
    <div className="comic-list">
      {comics.map((comic) => (
        <ComicCard key={comic.id} comic={comic} />
      ))}
    </div>
  </div>
);

export default Author;
