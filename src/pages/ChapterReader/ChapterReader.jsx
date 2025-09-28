import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import PageViewer from "../../components/PageViewer/PageViewer";
import Select from "react-select";
import "./ChapterReader.scss";
import { useGetComicPagesQuery } from "@/features/comicApi";

// Shared styles for react-select
const selectStyles = {
  control: (base, state) => ({
    ...base,
    minWidth: 140,
    borderRadius: 12,
    borderColor: state.isFocused ? "#3b82f6" : "#bfdbfe",
    boxShadow: state.isFocused ? "0 0 0 2px #3b82f633" : "none",
    fontWeight: 600,
    background: "#f5f7fa",
    color: "#2563eb",
    cursor: "pointer",
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isSelected
      ? "#6366f1"
      : state.isFocused
      ? "#dbeafe"
      : "#fff",
    color: state.isSelected ? "#fff" : "#222",
    fontWeight: state.isSelected ? 700 : 600,
    fontSize: "1rem",
    cursor: "pointer",
    padding: "10px 12px",
  }),
  singleValue: (base) => ({
    ...base,
    color: "#2563eb",
    fontWeight: 700,
    fontSize: "1.1rem",
  }),
  menu: (base) => ({
    ...base,
    borderRadius: 12,
    overflow: "hidden",
    zIndex: 20,
    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
  }),
  menuList: (base) => ({
    ...base,
    padding: 0,
  }),
};

const ChapterReader = () => {
  const navigate = useNavigate();
  const { chapterId = 1, slug = "one-piece" } = useParams();
  const { data: { pages, chapters } = {}, isSuccess: isPagesSuccess } =
    useGetComicPagesQuery({
      slug,
      chapterId,
    });

  if (isPagesSuccess) {
    const currentChapterIndex = Number(chapterId);

    const handleChapterChange = (option) => {
      if (option) {
        navigate(`/comics/${slug}/chapter/${option.value}`);
      }
    };

    const handleBack = () => {
      if (currentChapterIndex > 0) {
        const prevChapter = currentChapterIndex - 1;
        navigate(`/comics/${slug}/chapter/${prevChapter}`);
      }
    };

    const handleNext = () => {
      if (currentChapterIndex < chapters.length - 1) {
        const nextChapter = currentChapterIndex + 1;
        navigate(`/comics/${slug}/chapter/${nextChapter}`);
      }
    };
    const sortedChapters = [...chapters].sort((a, b) => b.chapter - a.chapter);

    return (
      <div className="chapter-reader container">
        <nav className="chapter-nav center-nav">
          <Link to="/" className="nav-btn">
            🏠 Trang chủ
          </Link>
          <button
            className="nav-btn"
            onClick={handleBack}
            disabled={currentChapterIndex == sortedChapters.at(-1).chapter}
          >
            ← Chương trước
          </button>
          <div className="chapter-select-wrapper">
            <Select
              classNamePrefix="chapter-select"
              value={sortedChapters
                .map((c) => ({
                  value: c.chapter,
                  label: `Chapter ${c.chapter}`,
                }))
                .find((opt) => String(opt.value) === String(chapterId))}
              onChange={handleChapterChange}
              options={sortedChapters.map((c) => ({
                value: c.chapter,
                label: `Chapter ${c.chapter}`,
              }))}
              isSearchable={false}
              menuPlacement="auto"
              styles={selectStyles}
            />
          </div>
          <button
            className="nav-btn"
            onClick={handleNext}
            disabled={currentChapterIndex == sortedChapters[0].chapter}
          >
            Chương sau →
          </button>
        </nav>
        <h1>Đọc truyện</h1>
        <PageViewer pages={pages.imageUrl} />
        <nav className="chapter-nav center-nav bottom-nav">
          <Link to="/" className="nav-btn">
            🏠 Trang chủ
          </Link>
          <button
            className="nav-btn"
            onClick={handleBack}
            disabled={currentChapterIndex == sortedChapters.at(-1).chapter}
          >
            ← Chương trước
          </button>
          <div className="chapter-select-wrapper">
            <Select
              classNamePrefix="chapter-select"
              value={sortedChapters
                .map((c) => ({
                  value: c.chapter,
                  label: `Chapter ${c.chapter}`,
                }))
                .find((opt) => String(opt.value) === String(chapterId))}
              onChange={handleChapterChange}
              options={sortedChapters.map((c) => ({
                value: c.chapter,
                label: `Chapter ${c.chapter}`,
              }))}
              isSearchable={false}
              menuPlacement="auto"
              styles={selectStyles}
            />
          </div>
          <button
            className="nav-btn"
            onClick={handleNext}
            disabled={currentChapterIndex == sortedChapters[0].chapter}
          >
            Chương sau →
          </button>
        </nav>
      </div>
    );
  }
};

export default ChapterReader;
