import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { THEMES } from "../constants";
import { Event, Role } from "../types";
import { generateContent } from "../services/geminiService";
import ConfirmModal from "../components/confirmModal"; // ✅ Importamos el modal visual

const CreateEventPage: React.FC = () => {
  const { addEvent, currentUser, findEventById, updateEvent } = useAppContext();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEditing = Boolean(id);

  const [formData, setFormData] = useState({
    title: "",
    theme: THEMES[0],
    description: "",
    date: "",
    time: "",
    duration: 60,
    isPremium: false,
    price: 10,
  });

  const [imagePreview, setImagePreview] = useState<string>(
    "https://picsum.photos/800/600"
  );
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false); // ✅ Nuevo estado para modal
  const [successMessage, setSuccessMessage] = useState(""); // ✅ Mensaje dinámico

  useEffect(() => {
    if (!currentUser || currentUser.role !== Role.Host) {
      navigate("/login");
    }
  }, [currentUser, navigate]);

  useEffect(() => {
    if (isEditing && id && currentUser) {
      const eventToEdit = findEventById(id);
      if (eventToEdit && eventToEdit.hostId === currentUser.id) {
        const eventDate = new Date(eventToEdit.date);
        setFormData({
          title: eventToEdit.title,
          theme: eventToEdit.theme,
          description: eventToEdit.description,
          date: eventDate.toISOString().split("T")[0],
          time: eventDate.toTimeString().substring(0, 5),
          duration: eventToEdit.duration,
          isPremium: eventToEdit.isPremium,
          price: eventToEdit.price || 10,
        });
        setImagePreview(eventToEdit.imageUrl);
      } else {
        navigate("/dashboard"); // Redirigir si no es propietario
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isEditing, findEventById, currentUser, navigate]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const { checked } = e.target as HTMLInputElement;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === "number" ? parseFloat(value) : value,
      }));
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImagePreview(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleGenerateWithAI = async () => {
    setIsLoadingAI(true);
    try {
      const prompt = `Genera un título y una descripción para un evento virtual con la temática "${formData.theme}". El título debe ser corto y atractivo. La descripción debe ser de 2 o 3 frases, explicando brevemente el propósito y el ambiente del evento. Devuelve la respuesta en formato JSON con las claves "title" y "description".`;
      const responseText = await generateContent(prompt);
      const responseJson = JSON.parse(responseText);
      setFormData((prev) => ({
        ...prev,
        title: responseJson.title,
        description: responseJson.description,
      }));
    } catch (error) {
      console.error("Error generating content with AI", error);
      alert("Hubo un error al generar el contenido. Inténtalo de nuevo.");
    } finally {
      setIsLoadingAI(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const eventDateTime = new Date(`${formData.date}T${formData.time}`);

    const eventData = {
      title: formData.title,
      theme: formData.theme,
      description: formData.description,
      imageUrl: imagePreview,
      date: eventDateTime.toISOString(),
      duration: formData.duration,
      isPremium: formData.isPremium,
      price: formData.isPremium ? formData.price : undefined,
    };

    if (isEditing && id) {
      const existingEvent = findEventById(id)!;
      updateEvent({ ...existingEvent, ...eventData });
      setSuccessMessage("Tu evento ha sido actualizado con éxito."); // ✅ Modal dinámico
      setShowSuccessModal(true);
    } else {
      addEvent(eventData);
      setSuccessMessage("Tu evento ha sido publicado con éxito."); // ✅ Modal dinámico
      setShowSuccessModal(true);
    }
  };

  const handleCloseModal = () => {
    setShowSuccessModal(false);
    navigate("/dashboard"); // ✅ Redirige automáticamente al panel del host
  };

  if (!currentUser || currentUser.role !== Role.Host) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-brand-dark">
        {isEditing ? "Editar Afiche Digital" : "Crear Afiche Digital"}
      </h1>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        {/* LEFT SIDE */}
        <div className="bg-white p-8 rounded-lg border border-gray-200 space-y-6">
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium text-gray-600 mb-1"
            >
              Título del Evento
            </label>
            <input
              type="text"
              name="title"
              id="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full bg-gray-50 border border-gray-300 text-brand-dark rounded-md p-2 focus:ring-2 focus:ring-brand-primary"
            />
          </div>
          <div>
            <label
              htmlFor="theme"
              className="block text-sm font-medium text-gray-600 mb-1"
            >
              Temática
            </label>
            <div className="flex items-center space-x-2">
              <select
                name="theme"
                id="theme"
                value={formData.theme}
                onChange={handleChange}
                className="flex-grow bg-gray-50 border border-gray-300 text-brand-dark rounded-md p-2 focus:ring-2 focus:ring-brand-primary"
              >
                {THEMES.map((theme) => (
                  <option key={theme} value={theme}>
                    {theme}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleGenerateWithAI}
                disabled={isLoadingAI}
                className="bg-brand-secondary hover:bg-brand-secondary-dark text-white font-bold py-2 px-4 rounded-md disabled:bg-slate-600"
              >
                {isLoadingAI ? "Generando..." : "💡 IA"}
              </button>
            </div>
          </div>
          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-gray-600 mb-1"
            >
              Descripción Detallada
            </label>
            <textarea
              name="description"
              id="description"
              value={formData.description}
              onChange={handleChange}
              rows={5}
              required
              className="w-full bg-gray-50 border border-gray-300 text-brand-dark rounded-md p-2 focus:ring-2 focus:ring-brand-primary"
            ></textarea>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="date"
                className="block text-sm font-medium text-gray-600 mb-1"
              >
                Fecha
              </label>
              <input
                type="date"
                name="date"
                id="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="w-full bg-gray-50 border border-gray-300 text-brand-dark rounded-md p-2"
              />
            </div>
            <div>
              <label
                htmlFor="time"
                className="block text-sm font-medium text-gray-600 mb-1"
              >
                Hora
              </label>
              <input
                type="time"
                name="time"
                id="time"
                value={formData.time}
                onChange={handleChange}
                required
                className="w-full bg-gray-50 border border-gray-300 text-brand-dark rounded-md p-2"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="duration"
              className="block text-sm font-medium text-gray-600 mb-1"
            >
              Duración (minutos)
            </label>
            <input
              type="number"
              name="duration"
              id="duration"
              value={formData.duration}
              onChange={handleChange}
              required
              min="30"
              step="15"
              className="w-full bg-gray-50 border border-gray-300 text-brand-dark rounded-md p-2"
            />
          </div>
          <div className="flex items-center space-x-4">
            <label
              htmlFor="isPremium"
              className="flex items-center space-x-2 cursor-pointer"
            >
              <input
                type="checkbox"
                name="isPremium"
                id="isPremium"
                checked={formData.isPremium}
                onChange={handleChange}
                className="h-5 w-5 rounded border-gray-300 text-brand-primary focus:ring-brand-primary"
              />
              <span className="font-medium text-brand-dark">Evento Premium</span>
            </label>
            {formData.isPremium && (
              <div className="flex items-center">
                <span className="text-brand-dark mr-2">$</span>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  min="1"
                  className="w-24 bg-gray-50 border border-gray-300 text-brand-dark rounded-md p-2"
                />
              </div>
            )}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-gray-50 p-2 rounded-lg border border-gray-200">
          <h2 className="text-xl font-bold text-center mb-2 text-brand-dark">
            Vista Previa del Afiche
          </h2>
          <div className="bg-white rounded-lg overflow-hidden shadow-lg border border-gray-300">
            <div className="relative">
              <img
                src={imagePreview}
                alt="Vista previa"
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-2 right-2">
                {formData.isPremium ? (
                  <span className="bg-brand-accent text-white text-xs font-bold px-3 py-1 rounded-full">
                    ${formData.price}
                  </span>
                ) : (
                  <span className="bg-brand-secondary text-white text-xs font-bold px-3 py-1 rounded-full">
                    Gratis
                  </span>
                )}
              </div>
            </div>
            <div className="p-4">
              <p className="text-sm text-brand-primary font-semibold">
                {formData.theme || "Temática"}
              </p>
              <h3 className="text-xl font-bold text-brand-dark mt-1 truncate">
                {formData.title || "Título del Evento"}
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                {formData.date
                  ? new Date(`${formData.date}T${formData.time || "00:00"}`).toLocaleString()
                  : "Fecha y Hora"}
              </p>

              <div className="flex items-center mt-4 pt-4 border-t border-gray-200">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-8 h-8 rounded-full mr-3"
                />
                <div>
                  <p className="text-sm text-gray-600">{currentUser.name}</p>
                  <span className="text-xs text-gray-500">Anfitrión</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 p-4">
            <label
              htmlFor="imageUrl"
              className="block text-sm font-medium text-gray-600 mb-1"
            >
              Imagen/Póster
            </label>
            <input
              type="file"
              name="imageUrl"
              id="imageUrl"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-primary file:text-white hover:file:bg-brand-primary-dark"
            />
          </div>
        </div>

        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full bg-brand-primary hover:bg-brand-primary-dark text-white font-bold py-3 px-4 rounded-lg transition-colors"
          >
            {isEditing ? "Actualizar Evento" : "Publicar Evento"}
          </button>
        </div>
      </form>

      {/* ✅ Modal visual centrado */}
      <ConfirmModal
        isOpen={showSuccessModal}
        title="Evento publicado"
        message={successMessage}
        confirmLabel="Aceptar"
        onConfirm={handleCloseModal}
        onCancel={handleCloseModal}
      />
    </div>
  );
};

export default CreateEventPage;
