import React, { useState } from "react";
import { REVIEWS } from "../data";
import { Review } from "../types";
import { Star, ShieldCheck, Plus, MessageSquare } from "lucide-react";

export function ReviewList() {
  const [reviewsList, setReviewsList] = useState<Review[]>(REVIEWS);
  const [showAddReview, setShowAddReview] = useState<boolean>(false);
  const [newAuthor, setNewAuthor] = useState<string>("");
  const [newLocation, setNewLocation] = useState<string>("");
  const [newRating, setNewRating] = useState<number>(5);
  const [newComment, setNewComment] = useState<string>("");
  const [newSize, setNewSize] = useState<string>("3-6 Meses");

  const colors = [
    "bg-amber-400 text-amber-950",
    "bg-blue-600 text-white",
    "bg-red-600 text-white",
    "bg-indigo-600 text-white",
    "bg-teal-500 text-white",
    "bg-emerald-600 text-white",
  ];

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newAuthor || !newComment || !newLocation) return;

    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const addedReview: Review = {
      id: `new-${Date.now()}`,
      author: newAuthor,
      location: newLocation,
      rating: newRating,
      comment: newComment,
      date: "Hace un momento",
      avatarColor: randomColor,
      verified: true,
      sizeBought: newSize,
    };

    setReviewsList([addedReview, ...reviewsList]);

    // Reset input fields
    setNewAuthor("");
    setNewLocation("");
    setNewRating(5);
    setNewComment("");
    setNewSize("3-6 Meses");
    setShowAddReview(false);
  };

  return (
    <div id="reseñas" className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-brand-red/10 text-brand-red rounded-md">
            <MessageSquare size={24} />
          </div>
          <div>
            <h3 className="font-display text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              Opiniones de Padres Orgullosos <span className="text-brand-blue font-black text-xs bg-brand-yellow/20 px-2 py-0.5 rounded-sm border border-brand-yellow/30">★ 4.9/5</span>
            </h3>
            <p className="text-slate-500 text-xs">
              Lee la experiencia de mamitas y papitas que ya visten a sus campeones
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowAddReview(!showAddReview)}
          className="flex items-center gap-1.5 px-4 py-2.5 bg-slate-950 hover:bg-slate-850 text-white font-display text-xs font-black rounded-lg transition-colors cursor-pointer uppercase tracking-wider"
        >
          <Plus size={14} /> Escribir Reseña
        </button>
      </div>

      {showAddReview && (
        <form onSubmit={handleAddReview} className="mb-8 p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-4 animate-fade-in">
          <h4 className="font-display text-sm font-black text-slate-800 uppercase tracking-wider">Cuentanos tu opinión</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">Nombre Completo</label>
              <input
                type="text"
                required
                placeholder="Ej. Estefania Pérez"
                value={newAuthor}
                onChange={(e) => setNewAuthor(e.target.value)}
                className="w-full text-xs px-3.5 py-2.5 bg-white rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">Ciudad y Dpto</label>
              <input
                type="text"
                required
                placeholder="Ej. Cartagena, BOL"
                value={newLocation}
                onChange={(e) => setNewLocation(e.target.value)}
                className="w-full text-xs px-3.5 py-2.5 bg-white rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">Talla Comprada</label>
              <select
                value={newSize}
                onChange={(e) => setNewSize(e.target.value)}
                className="w-full text-xs px-3.5 py-2.5 bg-white rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue"
              >
                <option value="0-3 Meses">0-3 Meses</option>
                <option value="3-6 Meses">3-6 Meses</option>
                <option value="6-9 Meses">6-9 Meses</option>
                <option value="9-12 Meses">9-12 Meses</option>
                <option value="12-18 Meses">12-18 Meses</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">Calificación (Estrellas)</label>
              <div className="flex gap-1.5 items-center mt-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewRating(star)}
                    className="text-brand-yellow focus:outline-none scale-105"
                  >
                    <Star size={24} fill={newRating >= star ? "#FCD116" : "none"} stroke={newRating >= star ? "#FCD116" : "currentColor"} />
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">Tu reseña</label>
            <textarea
              required
              rows={3}
              placeholder="¿Qué tal le pareció la tela de algodón, el tamaño, color y el cambio de pañal?"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="w-full text-xs px-3.5 py-2.5 bg-white rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 bg-brand-yellow text-brand-blue font-display text-xs font-black rounded-md hover:bg-brand-yellow/90 duration-200 transition-colors cursor-pointer uppercase tracking-wider"
          >
            Publicar Comentario
          </button>
        </form>
      )}

      <div className="space-y-4">
        {reviewsList.map((review) => {
          // Get initials
          const initials = review.author
            .split(" ")
            .map((word) => word[0])
            .slice(0, 2)
            .join("")
            .toUpperCase();

          return (
            <div key={review.id} className="p-4 md:p-5 border border-slate-200/60 bg-slate-50/40 rounded-xl flex flex-col md:flex-row gap-4 items-start transition-all hover:border-slate-200">
              {/* Avatar and Info */}
              <div className="flex md:flex-col items-center gap-3 md:text-center w-full md:w-32 flex-shrink-0">
                <div className={`w-12 h-12 rounded-lg font-display font-black text-sm flex items-center justify-center ${review.avatarColor}`}>
                  {initials}
                </div>
                <div>
                  <h4 className="font-display font-black text-sm text-slate-900 leading-tight">
                    {review.author}
                  </h4>
                  <p className="text-[10px] text-slate-400 font-medium mt-0.5">{review.location}</p>
                </div>
              </div>

              {/* Comment Content */}
              <div className="flex-grow space-y-2 w-full">
                <div className="flex justify-between items-center flex-wrap gap-2">
                  <div className="flex gap-0.5 text-brand-yellow">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        fill={i < review.rating ? "#FCD116" : "none"}
                        stroke={i < review.rating ? "#FCD116" : "#cbd5e1"}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] text-slate-400 italic font-mono">{review.date}</span>
                </div>

                <p className="text-xs md:text-sm text-slate-700 leading-relaxed font-medium">
                  "{review.comment}"
                </p>

                {/* Badges / Buy tags */}
                <div className="flex flex-wrap gap-2 pt-1 z-10">
                  <span className="bg-brand-blue/10 text-brand-blue text-[10px] font-bold px-2 py-0.5 rounded-sm border border-brand-blue/10">
                    Compró: Talla {review.sizeBought}
                  </span>
                  {review.verified && (
                    <span className="bg-emerald-500/10 text-emerald-800 text-[10px] font-bold px-2.5 py-0.5 rounded-sm flex items-center gap-1 border border-emerald-500/10">
                      <ShieldCheck size={12} /> Comprador Verificado
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
