import { Link } from "react-router-dom";
import "./ChapterList.scss";
import "@/utils/locale";
import { format } from "timeago.js";

const ChapterList = ({ chapters, comicSlug }) => {
  const sortedChapters = [...chapters].sort((a, b) => b.chapter - a.chapter);
  return (
    <div className="chapter-list">
      <h2>Danh sách chương</h2>
      <ul>
        {sortedChapters.map((chap) => (
          <li key={chap.chapter}>
            <Link to={`/comics/${comicSlug}/chapter/${chap.chapter}`}>
              Chapter - {chap.chapter}
            </Link>
            <span className="date">{format(chap.updatedAt, "vi")}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ChapterList;
