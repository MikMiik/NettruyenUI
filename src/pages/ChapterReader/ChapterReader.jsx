import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import PageViewer from "../../components/PageViewer/PageViewer";
import { Loading, ErrorMessage, EmptyState } from "../../components";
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
  const { chapterId, slug } = useParams();
  
  const { 
    data, 
    isLoading,
    isError,
    error,
    isSuccess 
  } = useGetComicPagesQuery(
    { slug, chapterId },
    { 
      skip: !slug || !chapterId,
      refetchOnMountOrArgChange: true 
    }
  );

  // Show loading state
  if (isLoading) {
    return (
      <div className="chapter-reader container">
        <Loading text="Đang tải chương truyện..." />
      </div>
    );
  }

  // Show error state
  if (isError) {
    return (
      <div className="chapter-reader container">
        <ErrorMessage
          title="Không thể tải chương truyện"
          message={error?.data?.message || "Đã có lỗi xảy ra khi tải chương truyện. Vui lòng thử lại sau."}
          onRetry={() => window.location.reload()}
          showBackHome={true}
        />
      </div>
    );
  }

  // Validate data
  if (!isSuccess || !data) {
    return (
      <div className="chapter-reader container">
        <ErrorMessage
          title="Không tìm thấy dữ liệu"
          message="Không thể tải thông tin chương truyện."
          showBackHome={true}
        />
      </div>
    );
  }

  const { pages, chapters } = data;

  // Validate chapters array
  if (!chapters || !Array.isArray(chapters) || chapters.length === 0) {
    return (
      <div className="chapter-reader container">
        <EmptyState
          icon="📚"
          title="Chưa có chương nào"
          message="Truyện này chưa có chương nào để đọc."
          actionText="Về trang chủ"
          actionLink="/"
        />
      </div>
    );
  }

  // Validate pages
  if (!pages || !pages.imageUrl || !Array.isArray(pages.imageUrl) || pages.imageUrl.length === 0) {
    return (
      <div className="chapter-reader container">
        <EmptyState
          icon="📄"
          title="Chương trống"
          message="Chương này chưa có nội dung để hiển thị."
          actionText="Quay lại"
          onAction={() => navigate(-1)}
        />
      </div>
    );
  }

  // Sort chapters by chapter number (descending - newest first)
  const sortedChapters = [...chapters].sort((a, b) => b.chapter - a.chapter);
  
  // Find current chapter object
  const currentChapterNumber = Number(chapterId);
  const currentChapterIndex = sortedChapters.findIndex(
    (c) => c.chapter === currentChapterNumber
  );

  // Check if current chapter exists
  if (currentChapterIndex === -1) {
    return (
      <div className="chapter-reader container">
        <ErrorMessage
          title="Không tìm thấy chương"
          message={`Không tìm thấy chương ${chapterId} trong truyện này.`}
          actionText="Về trang truyện"
          onAction={() => navigate(`/comics/${slug}`)}
          showBackHome={true}
        />
      </div>
    );
  }

  const currentChapter = sortedChapters[currentChapterIndex];

  // Navigation logic
  const hasPrevChapter = currentChapterIndex < sortedChapters.length - 1;
  const hasNextChapter = currentChapterIndex > 0;

  const handleChapterChange = (option) => {
    if (option && option.value) {
      navigate(`/comics/${slug}/chapter/${option.value}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrevChapter = () => {
    if (hasPrevChapter) {
      const prevChapter = sortedChapters[currentChapterIndex + 1];
      navigate(`/comics/${slug}/chapter/${prevChapter.chapter}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleNextChapter = () => {
    if (hasNextChapter) {
      const nextChapter = sortedChapters[currentChapterIndex - 1];
      navigate(`/comics/${slug}/chapter/${nextChapter.chapter}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Prepare options for Select
  const chapterOptions = sortedChapters.map((c) => ({
    value: c.chapter,
    label: `Chapter ${c.chapter}`,
  }));

  const selectedOption = chapterOptions.find(
    (opt) => opt.value === currentChapterNumber
  );

  return (
    <div className="chapter-reader container">
      {/* Top Navigation */}
      <nav className="chapter-nav center-nav">
        <Link to={`/comics/${slug}`} className="nav-btn">
          ← Về trang truyện
        </Link>
        <button
          className="nav-btn"
          onClick={handlePrevChapter}
          disabled={!hasPrevChapter}
          title={hasPrevChapter ? `Chương ${sortedChapters[currentChapterIndex + 1].chapter}` : "Không có chương trước"}
        >
          ← Chương trước
        </button>
        <div className="chapter-select-wrapper">
          <Select
            classNamePrefix="chapter-select"
            value={selectedOption}
            onChange={handleChapterChange}
            options={chapterOptions}
            isSearchable={false}
            menuPlacement="auto"
            styles={selectStyles}
            placeholder="Chọn chương..."
          />
        </div>
        <button
          className="nav-btn"
          onClick={handleNextChapter}
          disabled={!hasNextChapter}
          title={hasNextChapter ? `Chương ${sortedChapters[currentChapterIndex - 1].chapter}` : "Không có chương sau"}
        >
          Chương sau →
        </button>
        <Link to="/" className="nav-btn">
          🏠 Trang chủ
        </Link>
      </nav>

      {/* Chapter Title */}
      <h1>Chapter {currentChapter.chapter}</h1>

      {/* Page Viewer */}
      <PageViewer pages={pages.imageUrl} />

      {/* Bottom Navigation */}
      <nav className="chapter-nav center-nav bottom-nav">
        <Link to={`/comics/${slug}`} className="nav-btn">
          ← Về trang truyện
        </Link>
        <button
          className="nav-btn"
          onClick={handlePrevChapter}
          disabled={!hasPrevChapter}
          title={hasPrevChapter ? `Chương ${sortedChapters[currentChapterIndex + 1].chapter}` : "Không có chương trước"}
        >
          ← Chương trước
        </button>
        <div className="chapter-select-wrapper">
          <Select
            classNamePrefix="chapter-select"
            value={selectedOption}
            onChange={handleChapterChange}
            options={chapterOptions}
            isSearchable={false}
            menuPlacement="auto"
            styles={selectStyles}
            placeholder="Chọn chương..."
          />
        </div>
        <button
          className="nav-btn"
          onClick={handleNextChapter}
          disabled={!hasNextChapter}
          title={hasNextChapter ? `Chương ${sortedChapters[currentChapterIndex - 1].chapter}` : "Không có chương sau"}
        >
          Chương sau →
        </button>
        <Link to="/" className="nav-btn">
          🏠 Trang chủ
        </Link>
      </nav>
    </div>
  );
};

export default ChapterReader;
