function WorkerCard({ worker }) {

  const handleWhatsApp = () => {

    const phone = worker.telefono?.replace(/\D/g, "");

    window.open(
      `https://wa.me/${phone}`,
      "_blank"
    );
  };

  /* AVATAR COLORS */

  const colors = [
    "bg-orange-500",
    "bg-blue-500",
    "bg-emerald-500",
    "bg-purple-500",
    "bg-pink-500",
    "bg-cyan-500",
  ];

  const randomColor =
    colors[
      worker.name?.length % colors.length
    ];

  /* INITIALS */

  const initials = worker.name
    ?.split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (

    <div className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 mb-5">

      {/* TOP */}

      <div className="flex gap-4 items-start">

        {/* AVATAR */}

        <div
          className={`
            ${randomColor}
            w-20 h-20
            rounded-3xl
            flex items-center justify-center
            text-white
            text-2xl
            font-bold
            shadow-lg
            shrink-0
          `}
        >
          {initials}
        </div>

        {/* INFO */}

        <div className="flex-1 min-w-0">

          {/* NAME */}

          <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">
            {worker.name}
          </h3>

          {/* OFICIO */}

          <div className="mt-2 inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-sm font-semibold">

            <span>🛠️</span>

            {worker.oficio}

          </div>

          {/* LOCATION */}

          <div className="mt-3 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">

            <span>📍</span>

            <span>
              {worker.ciudad}
            </span>

          </div>

          {/* RATING */}

          <div className="mt-2 flex items-center gap-2 text-sm">

            <span className="text-yellow-500">
              ⭐
            </span>

            <span className="font-medium">
              {worker.rating}
            </span>

          </div>
        </div>
      </div>

      {/* DESCRIPTION */}

      {worker.descripcion && (

        <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">

          {worker.descripcion}

        </p>
      )}

      {/* SOCIALS */}

      {(worker.instagram || worker.facebook) && (

        <div className="flex gap-4 mt-5 text-sm">

          {worker.instagram && (

            <a
              href={worker.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-500 font-medium hover:opacity-80 transition"
            >
              📸 Instagram
            </a>
          )}

          {worker.facebook && (

            <a
              href={worker.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 font-medium hover:opacity-80 transition"
            >
              📘 Facebook
            </a>
          )}
        </div>
      )}

      {/* CTA */}

      <button
        onClick={handleWhatsApp}
        className="
          w-full
          mt-6
          bg-orange-500
          hover:bg-orange-600
          active:scale-[0.98]
          text-white
          font-semibold
          py-4
          rounded-2xl
          transition-all
          shadow-lg
          shadow-orange-500/20
        "
      >
        Contactar por WhatsApp
      </button>
    </div>
  );
}

export default WorkerCard;