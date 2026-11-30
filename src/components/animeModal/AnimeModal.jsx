import { useState } from "react";
import AnimeEditForm from "../animeEditForm/AnimeEditForm";
import "./AnimeModal.css";

/** Shows more information about one anime. */
const AnimeModal = (props) => {
  const [showEdit, setShowEdit] = useState(false);
  const [deleting, setDeleting] = useState(false);

  /* Confirms before sending the delete request */
  const deleteAnime = async () => {
    if (!window.confirm(`Delete ${props.anime.title}?`)) return;
    setDeleting(true);
    const deleted = await props.onDelete(props.anime._id);
    if (!deleted) setDeleting(false);
  };

  /* Covers the page while details are open */
  return (
    <div className="modal-background">
      <section className="anime-modal" role="dialog" aria-modal="true">
        {/* Closes the modal */}
        <button className="modal-close" onClick={props.onClose}>Close</button>
        {showEdit ? (
          <AnimeEditForm
            anime={props.anime}
            server={props.server}
            onEdit={props.onEdit}
            onCancel={() => setShowEdit(false)}
          />
        ) : (
          <>
            {/* Selected anime details */}
            <img src={props.image} alt={props.anime.title} />
            <div>
              <h2>{props.anime.title}</h2>
              <p className="anime-details">{props.anime.genre} • {props.anime.year}</p>
              <p>{props.anime.description}</p>
              <div className="anime-actions">
                <button className="button" onClick={() => setShowEdit(true)}>Edit Anime</button>
                <button className="delete-button" onClick={deleteAnime} disabled={deleting}>
                  {deleting ? "Deleting..." : "Delete Anime"}
                </button>
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
};

export default AnimeModal;
