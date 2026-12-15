"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Plus,
  Search,
  Tv,
  CheckCircle2,
  Clock,
  Star,
  Trash2,
  RotateCcw,
  X,
  Play,
  Sparkles,
  Sun,
  Moon,
  Loader2,
} from "lucide-react";
import Link from "next/link";

const defaultAnimeList = [
  {
    id: "ani-1",
    anilistId: 21,
    title: "One Piece",
    genre: "Adventure • Action",
    status: "Watching",
    currentEp: 1086,
    totalEp: 1122,
    rating: 10.0,
    image: "",
  },
  {
    id: "ani-2",
    anilistId: 16498,
    title: "Attack on Titan",
    genre: "Action • Dark Fantasy",
    status: "Completed",
    currentEp: 89,
    totalEp: 89,
    rating: 9.9,
    image: "",
  },
  {
    id: "ani-3",
    anilistId: 5114,
    title: "Fullmetal Alchemist: Brotherhood",
    genre: "Action • Adventure",
    status: "Completed",
    currentEp: 64,
    totalEp: 64,
    rating: 10.0,
    image: "",
  },
  {
    id: "ani-4",
    anilistId: 113415,
    title: "Jujutsu Kaisen",
    genre: "Action • Supernatural",
    status: "Completed",
    currentEp: 47,
    totalEp: 47,
    rating: 9.5,
    image: "",
  },
  {
    id: "ani-5",
    anilistId: 11061,
    title: "Hunter x Hunter (2011)",
    genre: "Action • Adventure",
    status: "Completed",
    currentEp: 148,
    totalEp: 148,
    rating: 9.8,
    image: "",
  },
  {
    id: "ani-6",
    anilistId: 9253,
    title: "Steins;Gate",
    genre: "Sci-Fi • Thriller",
    status: "Completed",
    currentEp: 24,
    totalEp: 24,
    rating: 9.6,
    image: "",
  },
  {
    id: "ani-7",
    anilistId: 101348,
    title: "Vinland Saga",
    genre: "Action • Adventure • Drama",
    status: "Watching",
    currentEp: 35,
    totalEp: 48,
    rating: 9.4,
    image: "",
  },
  {
    id: "ani-8",
    anilistId: 101922,
    title: "Demon Slayer: Kimetsu no Yaiba",
    genre: "Action • Supernatural",
    status: "Watching",
    currentEp: 55,
    totalEp: 63,
    rating: 9.0,
    image: "",
  },
  {
    id: "ani-9",
    anilistId: 151807,
    title: "Solo Leveling",
    genre: "Action • Fantasy",
    status: "Plan to Watch",
    currentEp: 0,
    totalEp: 25,
    rating: 8.8,
    image: "",
  },
  {
    id: "ani-10",
    anilistId: 154587,
    title: "Frieren: Beyond Journey's End",
    genre: "Adventure • Fantasy",
    status: "Watching",
    currentEp: 20,
    totalEp: 28,
    rating: 9.7,
    image: "",
  },
  {
    id: "ani-11",
    anilistId: 1535,
    title: "Death Note",
    genre: "Mystery • Psychological",
    status: "Completed",
    currentEp: 37,
    totalEp: 37,
    rating: 9.0,
    image: "",
  },
  {
    id: "ani-12",
    anilistId: 20464,
    title: "Haikyu!!",
    genre: "Sports • Drama",
    status: "Completed",
    currentEp: 85,
    totalEp: 85,
    rating: 9.2,
    image: "",
  },
  {
    id: "ani-13",
    anilistId: 127230,
    title: "Chainsaw Man",
    genre: "Action • Horror",
    status: "Completed",
    currentEp: 12,
    totalEp: 12,
    rating: 8.9,
    image: "",
  },
  {
    id: "ani-14",
    anilistId: 101921,
    title: "Kaguya-sama: Love Is War",
    genre: "Comedy • Romance",
    status: "Plan to Watch",
    currentEp: 0,
    totalEp: 37,
    rating: 9.1,
    image: "",
  },
  {
    id: "ani-15",
    anilistId: 21507,
    title: "Mob Psycho 100",
    genre: "Action • Comedy • Supernatural",
    status: "Completed",
    currentEp: 37,
    totalEp: 37,
    rating: 9.5,
    image: "",
  },
];

const STORAGE_KEY = "praize_anime_watchlist_v12";
const THEME_KEY = "praize_anime_theme_v1";

// Batch fetch exact verified posters for all default AniList IDs in 1 single API call
async function fetchPostersByIds(ids) {
  const graphqlQuery = `
    query ($ids: [Int]) {
      Page(page: 1, perPage: 50) {
        media(id_in: $ids, type: ANIME) {
          id
          coverImage {
            extraLarge
            large
          }
        }
      }
    }
  `;

  const response = await fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      query: graphqlQuery,
      variables: { ids },
    }),
  });

  if (!response.ok) return {};
  const json = await response.json();
  const mediaList = json?.data?.Page?.media || [];

  const map = {};
  for (const item of mediaList) {
    map[item.id] = item.coverImage?.extraLarge || item.coverImage?.large || "";
  }
  return map;
}

// Live search helper for Add Series modal
async function searchAniList(query, limit = 5) {
  const graphqlQuery = `
    query ($search: String, $perPage: Int) {
      Page(page: 1, perPage: $perPage) {
        media(search: $search, type: ANIME, sort: POPULARITY_DESC) {
          id
          title {
            english
            romaji
          }
          coverImage {
            extraLarge
            large
          }
          genres
          episodes
          averageScore
        }
      }
    }
  `;

  const response = await fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      query: graphqlQuery,
      variables: { search: query, perPage: limit },
    }),
  });

  if (!response.ok) return [];
  const json = await response.json();
  return json?.data?.Page?.media || [];
}

export default function AnimeWatchlistTracker() {
  const [animeList, setAnimeList] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const [brokenImages, setBrokenImages] = useState({});

  // Modal Form & Live Search State
  const [modalTitle, setModalTitle] = useState("");
  const [modalGenre, setModalGenre] = useState("");
  const [modalImage, setModalImage] = useState("");
  const [modalCurrentEp, setModalCurrentEp] = useState(0);
  const [modalTotalEp, setModalTotalEp] = useState(12);
  const [modalRating, setModalRating] = useState(9.0);
  const [modalStatus, setModalStatus] = useState("Watching");
  const [suggestions, setSuggestions] = useState([]);
  const [isSearchingApi, setIsSearchingApi] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Hydrate missing posters for any default entries automatically
  const hydrateMissingPosters = async (list) => {
    const missingIds = list
      .filter((item) => item.anilistId && !item.image)
      .map((item) => item.anilistId);

    if (missingIds.length === 0) return;

    try {
      const posterMap = await fetchPostersByIds(missingIds);
      if (Object.keys(posterMap).length > 0) {
        setAnimeList((prev) =>
          prev.map((item) =>
            item.anilistId && posterMap[item.anilistId]
              ? { ...item, image: posterMap[item.anilistId] }
              : item
          )
        );
      }
    } catch {
      // Keep fallback gracefully if offline
    }
  };

  useEffect(() => {
    let initialList = defaultAnimeList;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        initialList = JSON.parse(saved);
      } catch {
        initialList = defaultAnimeList;
      }
    }

    setAnimeList(initialList);
    hydrateMissingPosters(initialList);

    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme) {
      setTheme(savedTheme);
    }

    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(animeList));
    }
  }, [animeList, isLoaded]);

  // Live debounced search as user types in the Add Series modal
  useEffect(() => {
    if (!isAddModalOpen || modalTitle.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearchingApi(true);
      try {
        const results = await searchAniList(modalTitle.trim(), 5);
        setSuggestions(results);
      } catch {
        setSuggestions([]);
      } finally {
        setIsSearchingApi(false);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [modalTitle, isAddModalOpen]);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem(THEME_KEY, nextTheme);
  };

  const openAddModal = () => {
    setModalTitle("");
    setModalGenre("");
    setModalImage("");
    setModalCurrentEp(0);
    setModalTotalEp(12);
    setModalRating(9.0);
    setModalStatus("Watching");
    setSuggestions([]);
    setIsAddModalOpen(true);
  };

  const selectSuggestion = (media) => {
    const bestTitle = media.title?.english || media.title?.romaji || "";
    const bestPoster = media.coverImage?.extraLarge || media.coverImage?.large || "";
    const bestGenres = media.genres?.slice(0, 3).join(" • ") || "Action • Adventure";
    const bestEpisodes = media.episodes || 12;
    const bestScore = media.averageScore ? Number((media.averageScore / 10).toFixed(1)) : 8.5;

    setModalTitle(bestTitle);
    setModalImage(bestPoster);
    setModalGenre(bestGenres);
    setModalTotalEp(bestEpisodes);
    setModalRating(bestScore);
    setSuggestions([]);
  };

  const updateEpisode = (id, delta) => {
    setAnimeList((prev) =>
      prev.map((anime) => {
        if (anime.id !== id) return anime;
        const nextEp = Math.max(0, Math.min(anime.totalEp, anime.currentEp + delta));
        let nextStatus = anime.status;

        if (nextEp === anime.totalEp && anime.totalEp > 0) {
          nextStatus = "Completed";
        } else if (nextEp > 0 && anime.status === "Plan to Watch") {
          nextStatus = "Watching";
        } else if (nextEp < anime.totalEp && anime.status === "Completed") {
          nextStatus = "Watching";
        }

        return { ...anime, currentEp: nextEp, status: nextStatus };
      })
    );
  };

  const changeStatus = (id, newStatus) => {
    setAnimeList((prev) =>
      prev.map((anime) => {
        if (anime.id !== id) return anime;
        const updatedEp = newStatus === "Completed" ? anime.totalEp : anime.currentEp;
        return { ...anime, status: newStatus, currentEp: updatedEp };
      })
    );
  };

  const deleteAnime = (id) => {
    setAnimeList((prev) => prev.filter((anime) => anime.id !== id));
  };

  const handleAddAnime = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    let finalTitle = modalTitle.trim();
    let finalGenre = modalGenre.trim();
    let finalImage = modalImage.trim();
    let finalTotalEp = Math.max(1, Number(modalTotalEp) || 12);
    let finalRating = Math.min(10, Math.max(1, Number(modalRating) || 9.0));

    if (!finalImage && finalTitle) {
      try {
        const matches = await searchAniList(finalTitle, 1);
        const top = matches[0];
        if (top) {
          finalImage = top.coverImage?.extraLarge || top.coverImage?.large || "";
          if (!finalGenre && top.genres?.length) {
            finalGenre = top.genres.slice(0, 3).join(" • ");
          }
          if (top.episodes && modalTotalEp === 12) {
            finalTotalEp = top.episodes;
          }
          if (top.averageScore && modalRating === 9.0) {
            finalRating = Number((top.averageScore / 10).toFixed(1));
          }
        }
      } catch {
        // Proceed gracefully if offline
      }
    }

    const safeCurrentEp = Math.max(0, Math.min(finalTotalEp, Number(modalCurrentEp) || 0));
    const finalStatus = safeCurrentEp === finalTotalEp ? "Completed" : modalStatus;

    const newEntry = {
      id: `ani-${Date.now()}`,
      title: finalTitle,
      genre: finalGenre || "Action • Adventure",
      image: finalImage,
      status: finalStatus,
      currentEp: safeCurrentEp,
      totalEp: finalTotalEp,
      rating: finalRating,
    };

    setAnimeList((prev) => [newEntry, ...prev]);
    setIsSubmitting(false);
    setIsAddModalOpen(false);
  };

  const resetDefaults = async () => {
    setBrokenImages({});
    setAnimeList(defaultAnimeList);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultAnimeList));
    await hydrateMissingPosters(defaultAnimeList);
  };

  const totalEpisodesWatched = animeList.reduce((sum, item) => sum + item.currentEp, 0);
  const completedCount = animeList.filter((item) => item.status === "Completed").length;
  const watchingCount = animeList.filter((item) => item.status === "Watching").length;

  const filteredAnime = animeList.filter((anime) => {
    const matchesTab = activeTab === "All" || anime.status === activeTab;
    const matchesSearch =
      anime.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      anime.genre.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const tabs = ["All", "Watching", "Completed", "Plan to Watch"];
  const isDark = theme === "dark";

  return (
    <div
      className={`min-h-screen font-sans transition-colors duration-300 pb-20 ${
        isDark
          ? "bg-[#07090e] text-slate-100 selection:bg-cyan-400 selection:text-slate-950"
          : "bg-[#F8F9FA] text-slate-900 selection:bg-rose-500 selection:text-white"
      }`}
    >
      {/* Header */}
      <header
        className={`sticky top-0 z-40 backdrop-blur-md border-b px-6 py-4 shadow-sm transition-colors duration-300 ${
          isDark ? "bg-[#07090e]/80 border-slate-800/80" : "bg-white/80 border-slate-200/80"
        }`}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <Link
            href="/"
            className={`flex items-center gap-2 text-xs font-semibold transition group ${
              isDark ? "text-slate-400 hover:text-cyan-400" : "text-slate-600 hover:text-rose-600"
            }`}
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Portfolio Home
          </Link>

          <div className="flex items-center gap-2.5 font-bold tracking-tight text-sm sm:text-base">
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-md ${
                isDark
                  ? "bg-gradient-to-tr from-cyan-500 to-indigo-600 shadow-cyan-500/20"
                  : "bg-gradient-to-tr from-rose-500 to-orange-500 shadow-rose-500/20"
              }`}
            >
              <Tv size={16} />
            </div>
            <span>KORO // WATCHLIST</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              title={isDark ? "Switch to Day Mode" : "Switch to Night Mode"}
              className={`p-2.5 rounded-xl border transition flex items-center gap-1.5 text-xs font-bold ${
                isDark
                  ? "bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800"
                  : "bg-white border-slate-200 text-indigo-600 hover:bg-slate-50 shadow-sm"
              }`}
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
              <span className="hidden sm:inline">{isDark ? "Day" : "Night"}</span>
            </button>

            <button
              onClick={openAddModal}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl shadow-lg transition-all transform active:scale-95 ${
                isDark
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 shadow-cyan-500/25"
                  : "bg-rose-600 hover:bg-rose-700 text-white shadow-rose-600/25"
              }`}
            >
              <Plus size={16} /> Add Series
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-6 pt-10 space-y-8">
        {/* Hero Banner Section */}
        <div
          className={`border rounded-3xl p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 transition-colors duration-300 ${
            isDark ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200/80"
          }`}
        >
          <div className="space-y-2">
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                isDark
                  ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/20"
                  : "bg-rose-50 text-rose-600 border-rose-100"
              }`}
            >
              <Sparkles size={13} /> Seasonal Tracker Hub
            </div>
            <h1
              className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              My Anime Library
            </h1>
            <p className={`text-sm max-w-lg ${isDark ? "text-slate-400" : "text-slate-500"}`}>
              Manage your ongoing series, monitor episode milestones, and keep your watch history organized in one clean space.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center gap-3">
            <div
              className={`border rounded-2xl p-4 text-center min-w-[100px] sm:min-w-[110px] ${
                isDark ? "bg-slate-950/60 border-slate-800" : "bg-slate-50 border-slate-200"
              }`}
            >
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Watching</p>
              <p className={`text-2xl font-black mt-1 ${isDark ? "text-cyan-400" : "text-rose-600"}`}>
                {watchingCount}
              </p>
            </div>
            <div
              className={`border rounded-2xl p-4 text-center min-w-[100px] sm:min-w-[110px] ${
                isDark ? "bg-slate-950/60 border-slate-800" : "bg-slate-50 border-slate-200"
              }`}
            >
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Completed</p>
              <p className="text-2xl font-black text-emerald-500 mt-1">{completedCount}</p>
            </div>
            <div
              className={`border rounded-2xl p-4 text-center min-w-[100px] sm:min-w-[110px] ${
                isDark ? "bg-slate-950/60 border-slate-800" : "bg-slate-50 border-slate-200"
              }`}
            >
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total EPs</p>
              <p className={`text-2xl font-black mt-1 ${isDark ? "text-amber-400" : "text-indigo-600"}`}>
                {totalEpisodesWatched}
              </p>
            </div>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const count =
                tab === "All"
                  ? animeList.length
                  : animeList.filter((item) => item.status === tab).length;

              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2.5 text-xs font-bold rounded-xl transition flex items-center gap-2 shadow-sm ${
                    activeTab === tab
                      ? isDark
                        ? "bg-cyan-400 text-slate-950 shadow-cyan-400/20"
                        : "bg-slate-900 text-white shadow-slate-900/10"
                      : isDark
                      ? "bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800"
                      : "bg-white text-slate-600 hover:text-slate-900 border border-slate-200"
                  }`}
                >
                  <span>{tab}</span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-md ${
                      activeTab === tab
                        ? isDark
                          ? "bg-slate-950 text-cyan-300"
                          : "bg-rose-500 text-white"
                        : isDark
                        ? "bg-slate-800 text-slate-300"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:w-72">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search series or genres..."
                className={`w-full pl-10 pr-4 py-2.5 text-xs rounded-xl focus:outline-none transition shadow-sm ${
                  isDark
                    ? "bg-slate-900/80 border border-slate-800 text-white placeholder:text-slate-500 focus:border-cyan-400"
                    : "bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-rose-500"
                }`}
              />
            </div>

            <button
              onClick={resetDefaults}
              title="Reset to default list"
              className={`p-2.5 border rounded-xl transition shadow-sm ${
                isDark
                  ? "bg-slate-900/80 hover:bg-slate-800 border-slate-800 text-slate-400 hover:text-white"
                  : "bg-white hover:bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-900"
              }`}
            >
              <RotateCcw size={16} />
            </button>
          </div>
        </div>

        {/* Anime Cards Grid with Poster Artwork */}
        {filteredAnime.length === 0 ? (
          <div
            className={`text-center py-24 rounded-3xl border shadow-sm ${
              isDark ? "bg-slate-900/40 border-slate-800" : "bg-white border-slate-200"
            }`}
          >
            <p className="text-sm font-medium text-slate-400">No series found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredAnime.map((anime) => {
                const progressPercent = Math.round((anime.currentEp / anime.totalEp) * 100);
                const hasValidImage = anime.image && !brokenImages[anime.id];

                return (
                  <motion.div
                    layout
                    key={anime.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className={`border rounded-3xl overflow-hidden flex flex-col sm:flex-row transition-all shadow-sm hover:shadow-md group ${
                      isDark
                        ? "bg-slate-900/70 border-slate-800 hover:border-slate-700"
                        : "bg-white border-slate-200/80 hover:border-slate-300"
                    }`}
                  >
                    {/* Anime Poster Column */}
                    <div className="relative w-full sm:w-40 h-52 sm:h-auto shrink-0 overflow-hidden bg-slate-800">
                      {hasValidImage ? (
                        <img
                          src={anime.image}
                          alt={anime.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [anime.id]: true }))
                          }
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div
                          className={`w-full h-full flex flex-col items-center justify-center p-4 text-center ${
                            isDark
                              ? "bg-gradient-to-br from-cyan-900 via-slate-900 to-indigo-950 text-cyan-300"
                              : "bg-gradient-to-br from-rose-500 via-orange-500 to-amber-500 text-white"
                          }`}
                        >
                          <Tv size={28} className="mb-2 opacity-80" />
                          <span className="text-[11px] font-bold uppercase tracking-wider line-clamp-2">
                            {anime.title}
                          </span>
                        </div>
                      )}

                      {/* Floating Score Pill over Poster */}
                      <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md text-amber-400 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 border border-white/10 shadow">
                        <Star size={12} className="fill-amber-400 text-amber-400" /> {anime.rating}
                      </div>
                    </div>

                    {/* Series Content & Controls Column */}
                    <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
                      <div>
                        {/* Status Pill & Delete */}
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span
                            className={`text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5 ${
                              anime.status === "Completed"
                                ? isDark
                                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                  : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                : anime.status === "Watching"
                                ? isDark
                                  ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                                  : "bg-rose-50 text-rose-700 border border-rose-200"
                                : isDark
                                ? "bg-slate-800 text-slate-300 border border-slate-700"
                                : "bg-slate-100 text-slate-700 border border-slate-200"
                            }`}
                          >
                            {anime.status === "Completed" && <CheckCircle2 size={12} />}
                            {anime.status === "Watching" && (
                              <Play
                                size={12}
                                className={
                                  isDark
                                    ? "fill-cyan-400 text-cyan-400"
                                    : "fill-rose-600 text-rose-600"
                                }
                              />
                            )}
                            {anime.status === "Plan to Watch" && <Clock size={12} />}
                            {anime.status}
                          </span>

                          <button
                            onClick={() => deleteAnime(anime.id)}
                            className={`transition p-1.5 rounded-xl ${
                              isDark
                                ? "text-slate-500 hover:text-red-400 hover:bg-slate-800"
                                : "text-slate-400 hover:text-rose-600 hover:bg-slate-50"
                            }`}
                            title="Remove from list"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>

                        {/* Title & Genre */}
                        <h3
                          className={`text-base sm:text-lg font-bold transition-colors mb-1 leading-snug ${
                            isDark
                              ? "text-white group-hover:text-cyan-400"
                              : "text-slate-900 group-hover:text-rose-600"
                          }`}
                        >
                          {anime.title}
                        </h3>
                        <p className="text-xs font-medium text-slate-400 mb-5">{anime.genre}</p>
                      </div>

                      {/* Progress Bar & Controls */}
                      <div className="space-y-3.5">
                        <div>
                          <div className="flex justify-between text-xs font-semibold mb-1.5">
                            <span className="text-slate-400">
                              <strong className={isDark ? "text-white" : "text-slate-900"}>
                                {anime.currentEp}
                              </strong>{" "}
                              / {anime.totalEp} EP
                            </span>
                            <span
                              className={
                                isDark ? "text-cyan-400 font-bold" : "text-rose-600 font-bold"
                              }
                            >
                              {progressPercent}%
                            </span>
                          </div>

                          <div
                            className={`w-full h-2.5 rounded-full overflow-hidden p-0.5 border ${
                              isDark
                                ? "bg-slate-950 border-slate-800"
                                : "bg-slate-100 border-slate-200"
                            }`}
                          >
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${
                                anime.status === "Completed"
                                  ? "bg-emerald-500"
                                  : isDark
                                  ? "bg-cyan-400 shadow-lg shadow-cyan-400/30"
                                  : "bg-rose-500"
                              }`}
                              style={{ width: `${progressPercent}%` }}
                            />
                          </div>
                        </div>

                        {/* Bottom Action Row */}
                        <div
                          className={`flex items-center justify-between pt-3 border-t gap-2 ${
                            isDark ? "border-slate-800" : "border-slate-100"
                          }`}
                        >
                          <select
                            value={anime.status}
                            onChange={(e) => changeStatus(anime.id, e.target.value)}
                            className={`text-[11px] font-medium px-2.5 py-1.5 rounded-xl focus:outline-none transition cursor-pointer border ${
                              isDark
                                ? "bg-slate-950 border-slate-800 text-slate-300 focus:border-cyan-400"
                                : "bg-slate-50 border-slate-200 text-slate-700 focus:border-rose-500"
                            }`}
                          >
                            <option value="Watching">Watching</option>
                            <option value="Completed">Completed</option>
                            <option value="Plan to Watch">Plan to Watch</option>
                          </select>

                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => updateEpisode(anime.id, -1)}
                              disabled={anime.currentEp <= 0}
                              className={`px-2.5 py-1.5 text-[11px] font-semibold rounded-xl disabled:opacity-30 transition border ${
                                isDark
                                  ? "bg-slate-950 hover:bg-slate-800 border-slate-800 text-slate-300"
                                  : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                              }`}
                            >
                              -1
                            </button>
                            <button
                              onClick={() => updateEpisode(anime.id, 1)}
                              disabled={anime.currentEp >= anime.totalEp}
                              className={`px-3 py-1.5 text-[11px] font-bold rounded-xl disabled:opacity-30 transition shadow-sm ${
                                isDark
                                  ? "bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-cyan-400/20"
                                  : "bg-slate-900 hover:bg-slate-800 text-white"
                              }`}
                            >
                              +1 EP
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </main>

      {/* Add New Anime Modal with Live Poster Search */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`border w-full max-w-md p-6 sm:p-8 rounded-3xl shadow-2xl relative max-h-[90vh] overflow-y-auto ${
                isDark
                  ? "bg-slate-900 border-slate-800 text-white"
                  : "bg-white border-slate-200 text-slate-900"
              }`}
            >
              <button
                onClick={() => setIsAddModalOpen(false)}
                className={`absolute top-5 right-5 p-2 border rounded-xl transition ${
                  isDark
                    ? "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                    : "bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-900"
                }`}
              >
                <X size={16} />
              </button>

              <h2 className="text-xl font-bold mb-1">Add New Series</h2>
              <p className="text-xs text-slate-400 mb-5">
                Start typing any anime title to automatically load its official poster & info.
              </p>

              <form onSubmit={handleAddAnime} className="space-y-4">
                {/* Live Title Search Input + Autocomplete Dropdown */}
                <div className="relative">
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 opacity-80">
                    Anime Title *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={modalTitle}
                      onChange={(e) => {
                        setModalTitle(e.target.value);
                        if (modalImage) setModalImage("");
                      }}
                      placeholder="Type e.g. Bleach, Fire Force, Naruto..."
                      className={`w-full px-4 py-3 pr-10 text-xs rounded-xl focus:outline-none transition font-medium border ${
                        isDark
                          ? "bg-slate-950 border-slate-800 text-white focus:border-cyan-400"
                          : "bg-slate-50 border-slate-200 text-slate-900 focus:border-rose-500"
                      }`}
                    />
                    {isSearchingApi && (
                      <Loader2
                        size={15}
                        className="animate-spin absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                    )}
                  </div>

                  {/* Live Poster Match Suggestions */}
                  {suggestions.length > 0 && (
                    <div
                      className={`mt-2 rounded-2xl border overflow-hidden shadow-xl max-h-56 overflow-y-auto ${
                        isDark
                          ? "bg-slate-950 border-slate-800 divide-y divide-slate-800"
                          : "bg-white border-slate-200 divide-y divide-slate-100"
                      }`}
                    >
                      {suggestions.map((item) => {
                        const displayTitle = item.title?.english || item.title?.romaji;
                        const thumb = item.coverImage?.large;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => selectSuggestion(item)}
                            className={`w-full flex items-center gap-3 p-2.5 text-left transition ${
                              isDark ? "hover:bg-slate-900" : "hover:bg-slate-50"
                            }`}
                          >
                            {thumb && (
                              <img
                                src={thumb}
                                alt={displayTitle}
                                referrerPolicy="no-referrer"
                                className="w-10 h-14 object-cover rounded-lg shrink-0"
                              />
                            )}
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-bold truncate">{displayTitle}</p>
                              <p className="text-[11px] text-slate-400 truncate">
                                {item.genres?.slice(0, 2).join(" • ") || "Anime"} •{" "}
                                {item.episodes ? `${item.episodes} EP` : "Ongoing"}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Live Poster Preview when matched */}
                {modalImage && (
                  <div
                    className={`flex items-center gap-3 p-3 rounded-2xl border ${
                      isDark
                        ? "bg-slate-950/70 border-cyan-500/30"
                        : "bg-rose-50/60 border-rose-200"
                    }`}
                  >
                    <img
                      src={modalImage}
                      alt="Selected poster preview"
                      referrerPolicy="no-referrer"
                      className="w-12 h-16 object-cover rounded-xl shadow"
                    />
                    <div className="flex-1 min-w-0">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider ${
                          isDark ? "text-cyan-400" : "text-rose-600"
                        }`}
                      >
                        Official Poster Matched
                      </span>
                      <p className="text-xs font-bold truncate">{modalTitle}</p>
                      <p className="text-[11px] text-slate-400 truncate">{modalGenre}</p>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 opacity-80">
                    Genres
                  </label>
                  <input
                    type="text"
                    value={modalGenre}
                    onChange={(e) => setModalGenre(e.target.value)}
                    placeholder="Auto-filled or enter custom genres"
                    className={`w-full px-4 py-3 text-xs rounded-xl focus:outline-none transition font-medium border ${
                      isDark
                        ? "bg-slate-950 border-slate-800 text-white focus:border-cyan-400"
                        : "bg-slate-50 border-slate-200 text-slate-900 focus:border-rose-500"
                    }`}
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 opacity-80">
                      Watched
                    </label>
                    <input
                      type="number"
                      value={modalCurrentEp}
                      onChange={(e) => setModalCurrentEp(e.target.value)}
                      min={0}
                      className={`w-full px-3 py-3 text-xs rounded-xl focus:outline-none transition font-medium border ${
                        isDark
                          ? "bg-slate-950 border-slate-800 text-white focus:border-cyan-400"
                          : "bg-slate-50 border-slate-200 text-slate-900 focus:border-rose-500"
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 opacity-80">
                      Total EP *
                    </label>
                    <input
                      type="number"
                      value={modalTotalEp}
                      onChange={(e) => setModalTotalEp(e.target.value)}
                      min={1}
                      required
                      className={`w-full px-3 py-3 text-xs rounded-xl focus:outline-none transition font-medium border ${
                        isDark
                          ? "bg-slate-950 border-slate-800 text-white focus:border-cyan-400"
                          : "bg-slate-50 border-slate-200 text-slate-900 focus:border-rose-500"
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 opacity-80">
                      Score
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={modalRating}
                      onChange={(e) => setModalRating(e.target.value)}
                      min={1}
                      max={10}
                      className={`w-full px-3 py-3 text-xs rounded-xl focus:outline-none transition font-medium border ${
                        isDark
                          ? "bg-slate-950 border-slate-800 text-white focus:border-cyan-400"
                          : "bg-slate-50 border-slate-200 text-slate-900 focus:border-rose-500"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5 opacity-80">
                    Status
                  </label>
                  <select
                    value={modalStatus}
                    onChange={(e) => setModalStatus(e.target.value)}
                    className={`w-full px-4 py-3 text-xs rounded-xl focus:outline-none transition font-medium cursor-pointer border ${
                      isDark
                        ? "bg-slate-950 border-slate-800 text-white focus:border-cyan-400"
                        : "bg-slate-50 border-slate-200 text-slate-700 focus:border-rose-500"
                    }`}
                  >
                    <option value="Watching">Watching</option>
                    <option value="Plan to Watch">Plan to Watch</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-3.5 font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition mt-4 disabled:opacity-60 ${
                    isDark
                      ? "bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-cyan-400/25"
                      : "bg-rose-600 hover:bg-rose-700 text-white shadow-rose-600/25"
                  }`}
                >
                  {isSubmitting ? "Saving Series..." : "Save to Library"}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}