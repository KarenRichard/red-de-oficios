import { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase";

function Register({ onSuccess }) {
  const [form, setForm] = useState({
    name: "",
    oficio: "",
    pais: "",
    provincia: "",
    ciudad: "",
    telefono: "",
    descripcion: "",
    instagram: "",
    facebook: "",
  });

  const [loading, setLoading] = useState(false);
  const [loadingLocation, setLoadingLocation] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const getLocation = () => {
    if (!navigator.geolocation) {
      alert("Tu navegador no soporta geolocalización");
      return;
    }

    setLoadingLocation(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );

          const data = await res.json();

          setForm((prev) => ({
            ...prev,
            pais: data.address.country || "",
            provincia: data.address.state || "",
            ciudad:
              data.address.city ||
              data.address.town ||
              data.address.village ||
              "",
          }));
        } catch (error) {
          console.error(error);
          alert("No se pudo obtener la ubicación");
        } finally {
          setLoadingLocation(false);
        }
      },
      () => {
        alert("Permiso de ubicación denegado");
        setLoadingLocation(false);
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.oficio ||
      !form.ciudad ||
      !form.telefono
    ) {
      alert("Completá los campos obligatorios");
      return;
    }

    setLoading(true);

    try {
      await addDoc(collection(db, "workers"), {
        ...form,
        telefono: form.telefono.replace(/\D/g, ""),
        rating: 5,
        trabajos: 0,
        createdAt: new Date(),
      });

      alert("Perfil creado correctamente");

      setForm({
        name: "",
        oficio: "",
        pais: "",
        provincia: "",
        ciudad: "",
        telefono: "",
        descripcion: "",
        instagram: "",
        facebook: "",
      });

      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error(error);
      alert("Ocurrió un error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm">
      <h2 className="text-xl font-bold">
        Crear perfil
      </h2>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 mt-5"
      >
        <input
          name="name"
          placeholder="Nombre completo"
          value={form.name}
          onChange={handleChange}
          required
          className="input"
        />

        <input
          name="oficio"
          placeholder="Oficio"
          value={form.oficio}
          onChange={handleChange}
          required
          className="input"
        />

        <button
          type="button"
          onClick={getLocation}
          className="bg-slate-100 dark:bg-slate-800 py-3 rounded-2xl font-medium"
        >
          {loadingLocation
            ? "Detectando ubicación..."
            : "📍 Usar mi ubicación"}
        </button>

        <input
          name="pais"
          placeholder="País"
          value={form.pais}
          onChange={handleChange}
          className="input"
        />

        <input
          name="provincia"
          placeholder="Provincia"
          value={form.provincia}
          onChange={handleChange}
          className="input"
        />

        <input
          name="ciudad"
          placeholder="Ciudad"
          value={form.ciudad}
          onChange={handleChange}
          required
          className="input"
        />

        <input
          name="telefono"
          placeholder="WhatsApp"
          value={form.telefono}
          onChange={handleChange}
          required
          className="input"
        />

        <textarea
          name="descripcion"
          placeholder="Contá qué hacés"
          value={form.descripcion}
          onChange={handleChange}
          className="input min-h-[120px]"
        />

        <input
          name="instagram"
          placeholder="Instagram"
          value={form.instagram}
          onChange={handleChange}
          className="input"
        />

        <input
          name="facebook"
          placeholder="Facebook"
          value={form.facebook}
          onChange={handleChange}
          className="input"
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-2xl transition-all"
        >
          {loading ? "Guardando..." : "Crear perfil"}
        </button>
      </form>
    </div>
  );
}

export default Register;