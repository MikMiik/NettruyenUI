import { useGetHomeComicsQuery } from "@/features/comicApi";
import { Link } from "react-router-dom";
import ComicCard from "../../components/ComicCard/ComicCard";
import "./Home.scss";

const navItems = [
  { icon: "📚", label: "Tất cả truyện", href: "/comics" },
  { icon: "🔥", label: "Truyện hot", href: "/comics?type=featured" },
  { icon: "🆕", label: "Mới cập nhật", href: "/comics?type=latest" },
  { icon: "🏷️", label: "Lịch sử", href: "/history" },
];

const Home = () => {
  const {
    data: { featuredComics, latestComics, topRatedComics } = {},
    isSuccess: isSuccessComics,
  } = useGetHomeComicsQuery({
    refetchOnMountOrArgChange: true,
  });
  if (isSuccessComics) {
    return (
      <div className="home-page">
        {/* Hero Banner */}
        <header className="hero-banner">
          <div className="hero-gradient-bg" />
          <div className="container">
            <div className="hero-content">
              <h1>Đọc truyện tranh online miễn phí</h1>
              <p className="hero-slogan">
                Nền tảng đọc truyện hiện đại, giao diện sinh động, trải nghiệm
                tuyệt vời!
              </p>
            </div>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="number">10,000+</span>
              <span className="label">Truyện tranh</span>
            </div>
            <div className="stat">
              <span className="number">500K+</span>
              <span className="label">Người đọc</span>
            </div>
            <div className="stat">
              <span className="number">1M+</span>
              <span className="label">Lượt xem/ngày</span>
            </div>
          </div>
        </header>

        {/* Navigation Section */}
        <nav className="quick-nav">
          <div className="nav-grid">
            {navItems.map((item) => (
              <Link key={item.label} to={item.href} className="nav-item">
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </Link>
            ))}
          </div>
        </nav>

        <main className="container main-grid">
          <section className="featured-section">
            <div className="section-header">
              <h2>Truyện nổi bật</h2>
              <Link to="/comics?type=featured" className="view-all">
                Xem tất cả
              </Link>
            </div>
            <div className="featured-grid">
              {featuredComics.map((comic) => (
                <ComicCard key={comic.id} comic={comic} variant="featured" />
              ))}
            </div>
          </section>

          <div className="content-grid">
            <section className="main-content">
              <div className="section-header">
                <h2>Truyện mới cập nhật</h2>
                <Link to="/comics?type=latest" className="view-all">
                  Xem tất cả
                </Link>
              </div>
              <div className="comic-grid">
                {latestComics.map((comic) => (
                  <ComicCard key={comic.id} comic={comic} variant="featured" />
                ))}
              </div>
            </section>
            <aside className="sidebar">
              <div className="sidebar-section">
                <h3>Truyện được đánh giá cao</h3>
                <div className="top-list">
                  {topRatedComics.map((comic, index) => (
                    <div key={comic.id} className="top-item">
                      <span className="rank">{index + 1}</span>
                      <div className="info">
                        <h4>{comic.name}</h4>
                        <div className="meta">
                          <span className="ratingCount">
                            ⭐ {comic.ratingCount}
                          </span>
                          <span className="viewCount">
                            {comic.viewCount} lượt xem
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="sidebar-section">
                <h3>Thống kê</h3>
                <div className="quick-stats">
                  <div className="stat-item">
                    <span className="icon">📖</span>
                    <div>
                      <span className="number">2,847</span>
                      <span className="label">Truyện đang theo dõi</span>
                    </div>
                  </div>
                  <div className="stat-item">
                    <span className="icon">🔥</span>
                    <div>
                      <span className="number">156</span>
                      <span className="label">Truyện hot hôm nay</span>
                    </div>
                  </div>
                  <div className="stat-item">
                    <span className="icon">✨</span>
                    <div>
                      <span className="number">89</span>
                      <span className="label">Truyện mới phát hành</span>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </main>
      </div>
    );
  }
};

export default Home;
