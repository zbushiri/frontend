import { useState } from "react";
import axios from "axios";
import "./AnimeEditForm.css";

/** Edits one anime using the same rules as the server. */
const AnimeEditForm = (props) => {
  const [form, setForm] = useState({
    title: props.anime.title,
    genre: props.anime.genre,
    year: props.anime.year,
    description: props.anime.description
  });
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState("");

  /* Updates the field the user changed */
  const changeForm = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  /* Matches the Joi validation on the server */
  const validate = () => {
    if (form.title.trim().length < 2 || form.title.trim().length > 60) return "Enter a title between 2 and 60 characters.";
    if (form.genre.trim().length < 2 || form.genre.trim().length > 40) return "Enter a genre between 2 and 40 characters.";
    if (!Number.isInteger(Number(form.year)) || form.year < 1900 || form.year > 2100) return "Enter a valid release year.";
    if (form.description.trim().length < 10 || form.description.trim().length > 300) return "Enter a description between 10 and 300 characters.";
    if (image && !image.type.startsWith("image/")) return "Please choose an image file.";
    return "";
  };

  const submitForm = async (event) => {
    event.preventDefault();
    const formError = validate();
    if (formError) {
      setMessage(formError);
      return;
    }

    const data = new FormData();
    Object.keys(form).forEach((key) => data.append(key, form[key]));
    if (image) data.append("image", image);

    try {
      const response = await axios.put(`${props.server}/api/anime/${props.anime._id}`, data);
      props.onEdit(response.data);
    } catch (error) {
      setMessage(error.response?.data?.error || "Anime could not be edited.");
    }
  };

  return (
    <form className="anime-edit-form" onSubmit={submitForm}>
      <h2>Edit Anime</h2>
      <label>Title<input name="title" value={form.title} onChange={changeForm} required /></label>
      <label>Genre<input name="genre" value={form.genre} onChange={changeForm} required /></label>
      <label>Release Year<input name="year" type="number" min="1900" max="2100" value={form.year} onChange={changeForm} required /></label>
      <label>Description<textarea name="description" minLength="10" maxLength="300" value={form.description} onChange={changeForm} required /></label>
      <label>New Image (optional)<input type="file" accept="image/*" onChange={(event) => setImage(event.target.files[0])} /></label>
      <div className="edit-buttons">
        <button className="button" type="submit">Save Changes</button>
        <button className="cancel-button" type="button" onClick={props.onCancel}>Cancel</button>
      </div>
      {message && <p className="form-error">{message}</p>}
    </form>
  );
};

export default AnimeEditForm;
