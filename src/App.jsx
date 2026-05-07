import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase";

import WorkerCard from "./components/WorkerCard";
import Register from "./pages/Register";

import logo from "./assets/logo.png";

function App() {

  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [darkMode, setDarkMode] = useState(false);

  const [showForm, setShowForm] = useState(false);

  const [search, setSearch] = useState("");

  /* THEME */

  useEffect(() => {

    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

  }, [darkMode]);

  /* FETCH */

  const fetchWorkers = async () => {

    try {

      const querySnapshot = await getDocs(collection(db, "workers"));

      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setWorkers(data);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkers();
  }, []);

  /* FILTER */

  const filteredWorkers = workers.filter((worker) => {

    const oficio = worker.oficio?.toLowerCase() || "";
    const ciudad = worker.ciudad?.toLowerCase() || "";

    return (
      oficio.includes(search.toLowerCase()) ||
      ciudad.includes(search.toLowerCase())
    );
  });

  return (

    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white transition-colors duration-300">

      <div className="max-w-md mx-auto px-4 py-6">

        {/* HEADER */}

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">

            <img
              src={logo}
              alt="Red de Oficios"
              className="w-14 h-14 object-contain"
            />

            <div>

              <h1 className="text-2xl font-bold text-blue-600 leading-none">
                Red de Oficios
              </h1>

              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Servicios cerca tuyo
              </p>

            </div>
          </div>

          {/* THEME */}

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-3 py-2 shadow-sm transition-all"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

        </div>

        {/* HERO */}

        <div className="mt-8">

          <div className="bg-gradient-to-br from-blue-600 to-blue-500 rounded-3xl p-6 text-white shadow-xl">

            <h2 className="text-2xl font-bold leading-tight">
              Encontrá trabajadores
              <br />
              de confianza
            </h2>

            <p className="mt-3 text-blue-100 text-sm leading-relaxed">
              Electricistas, plomeros, albañiles y más.
              Contactalos directamente por WhatsApp.
            </p>

            <button
              onClick={() => setShowForm(!showForm)}
              className="mt-5 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-5 rounded-2xl transition-all"
            >
              {showForm
                ? "Cerrar registro"
                : "Sumarme como trabajador"}
            </button>

          </div>
        </div>

        {/* SEARCH */}

        <div className="mt-6">

          <input
            type="text"
            placeholder="Buscar oficio o ciudad"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input"
          />

        </div>

        {/* FORM */}

        {showForm && (

          <div className="mt-5">
            <Register onSuccess={fetchWorkers} />
          </div>

        )}

        {/* LIST */}

        <div className="mt-8">

          <h2 className="text-lg font-semibold mb-4">
            Trabajadores disponibles
          </h2>

          {loading ? (

            <p className="text-slate-500">
              Cargando trabajadores...
            </p>

          ) : filteredWorkers.length === 0 ? (

            <p className="text-slate-500">
              No encontramos trabajadores.
            </p>

          ) : (

            filteredWorkers.map((worker) => (

              <WorkerCard
                key={worker.id}
                worker={worker}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;