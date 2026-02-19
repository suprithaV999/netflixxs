import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import MovieRow from "@/components/MovieRow";

const categories = [
  { title: "Popular Movies", term: "popular" },
  { title: "Action", term: "action" },
  { title: "Comedy", term: "comedy" },
  { title: "Thriller", term: "thriller" },
  { title: "Drama", term: "drama" },
  { title: "Sci-Fi", term: "sci-fi" },
];

const Home = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroBanner />
      <section className="-mt-16 relative z-10 pb-12">
        {categories.map((cat) => (
          <MovieRow key={cat.term} title={cat.title} searchTerm={cat.term} />
        ))}
      </section>
    </main>
  );
};

export default Home;
