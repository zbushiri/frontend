import { useEffect, useState } from "react";
import axios from "axios";
import PageTitle from "../../components/pageTitle/PageTitle";
import Anime from "../../components/anime/Anime";
import AnimeForm from "../../components/animeForm/AnimeForm";
import AnimeModal from "../../components/animeModal/AnimeModal";
import "./AnimeShelf.css";

/* Uses the local server during development and Render on the live site */
const server = window.location.hostname === "localhost"
  ? "http://localhost:3001"
  : "https://backend-jcmr.onrender.com";

const AnimeShelf = () => {
  /* Stores the server list, selected card, and loading error */
  const [animeList, setAnimeList] = useState([]);
  const [selectedAnime, setSelectedAnime] = useState(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  /* Loads the Anime Shelf */
  useEffect(() => {
    const loadAnime = async () => {
      try {
        const response = await axios.get(`${server}/api/anime`);
        setAnimeList(response.data);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    loadAnime();
  }, []);

  /* Adds the new anime to the page */
  const addAnime = (anime) => {
    setAnimeList((list) => [...list, anime]);
  };

  /* Shows the edited anime without refreshing the page */
  const editAnime = (editedAnime) => {
    setAnimeList((list) => list.map((anime) =>
      anime._id === editedAnime._id ? editedAnime : anime
    ));
    setSelectedAnime(null);
    setSuccess(true);
    setMessage("Anime edited successfully.");
  };

  /* Deletes the anime from the server and page */
  const deleteAnime = async (animeId) => {
    try {
      await axios.delete(`${server}/api/anime/${animeId}`);
      setAnimeList((list) => list.filter((anime) => anime._id !== animeId));
      setSelectedAnime(null);
      setSuccess(true);
      setMessage("Anime deleted successfully.");
      return true;
    } catch {
      setSuccess(false);
      setMessage("Anime could not be deleted.");
      return false;
    }
  };

  return (
    <div id="anime-shelf" className="page">
      <PageTitle
        eyebrow="Find your next favorite"
        title="Anime Shelf"
        text="Add anime and create your own shelf of shows you want to remember."
      />

      {/* Anime cards */}
      <section className="cards anime-list">
        {/* Loading and error messages */}
        {error && <p className="anime-message">Anime could not be loaded.</p>}
        {loading && <p className="anime-message">Loading anime...</p>}
        {!loading && !error && animeList.length === 0 && <p className="anime-message">Your shelf is empty.</p>}
        {message && <p className={success ? "anime-message form-success" : "anime-message form-error"}>{message}</p>}
        {animeList.map((anime) => (
          <Anime
            key={anime._id}
            title={anime.title}
            genre={anime.genre}
            image={`${server}/images/${anime.main_image}`}
            onClick={() => setSelectedAnime(anime)}
          />
        ))}
      </section>

      {/* Add Anime form */}
      <AnimeForm server={server} onAdd={addAnime} />

      {/* Opens details for the selected anime */}
      {selectedAnime && (
        <AnimeModal
          anime={selectedAnime}
          image={`${server}/images/${selectedAnime.main_image}`}
          server={server}
          onEdit={editAnime}
          onDelete={deleteAnime}
          onClose={() => setSelectedAnime(null)}
        />
      )}
    </div>
  );
};

export default AnimeShelf;
