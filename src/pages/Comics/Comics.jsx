import ComicCard from "@/components/ComicCard/ComicCard";
import Pagination from "@/components/Pagination/Pagination";
import "./Comics.scss";
import { useSearchParams } from "react-router-dom";
import { useGetAllComicsQuery } from "@/features/comicApi";

const Comics = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const limit = searchParams.get("limit") || 12;
  const page = searchParams.get("page") || 1;
  const type = searchParams.get("type") || "all";

  const { data: { comics, count } = {}, isSuccess: isSuccessComics } =
    useGetAllComicsQuery(
      { limit, page, type },
      {
        refetchOnMountOrArgChange: true,
      }
    );
  if (isSuccessComics) {
    const handlePageChange = (page) => {
      setSearchParams({ page: page.toString() });
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
      <div className="comics-page container">
        <h1 className="comics-title">Tất cả truyện</h1>
        <div className="comics-grid">
          {comics?.map((comic) => (
            <ComicCard key={comic.id} comic={comic} />
          ))}
        </div>
        <div className="pagination-container">
          <Pagination
            currentPage={Number(page)}
            totalPages={Number(Math.ceil(count / limit))}
            onPageChange={handlePageChange}
          />
        </div>
      </div>
    );
  }
};

export default Comics;
