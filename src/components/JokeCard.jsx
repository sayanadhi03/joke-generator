import axios from "axios";
import React, { useEffect, useState } from "react";

export const JokeCard = () => {
  const [joke, setJoke] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        "https://official-joke-api.appspot.com/random_joke"
      );
      //   console.log(res.data);
      setJoke(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching joke:", error);
    }
  };

  useEffect(() => {
    handleSubmit();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full">
        {/* Elegant Header */}
        <div className="text-center mb-12">
          <div className="inline-block">
            <h1 className="text-6xl font-thin text-white tracking-wide mb-2 relative">
              Jest
              <span className="absolute -top-2 -right-8 text-xs font-medium text-amber-400 rotate-12">
                ™
              </span>
            </h1>
            <div className="h-px bg-gradient-to-r from-transparent via-amber-400/30 to-transparent w-full"></div>
            <p className="text-slate-300 text-sm font-light tracking-wider uppercase mt-2">
              Premium Comedy Experience
            </p>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-none shadow-2xl border border-amber-400/20 overflow-hidden">
          {/* Top Border Accent */}
          <div className="h-1 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400"></div>

          <div className="p-12">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="relative">
                  <div className="w-8 h-8 border-2 border-amber-400/20 rounded-full"></div>
                  <div className="w-8 h-8 border-2 border-amber-400 rounded-full border-t-transparent animate-spin absolute top-0 left-0"></div>
                </div>
                <p className="text-slate-300 text-sm font-light mt-6 tracking-wide">
                  Curating your moment of levity...
                </p>
              </div>
            ) : (
              <div className="space-y-8">
                {/* Joke Type */}
                <div className="text-center">
                  <span className="inline-block px-4 py-1 text-xs font-medium tracking-widest uppercase text-amber-400 bg-amber-400/10 rounded-full border border-amber-400/30">
                    {joke.type || "Classic"}
                  </span>
                </div>

                {/* Joke Content */}
                <div className="space-y-6">
                  <div className="text-center px-8">
                    <blockquote className="text-2xl font-light text-white leading-relaxed italic">
                      "{joke.setup}"
                    </blockquote>
                  </div>

                  {joke.punchline && (
                    <>
                      <div className="flex justify-center">
                        <div className="w-16 h-px bg-gradient-to-r from-amber-400/40 to-yellow-400/40"></div>
                      </div>
                      <div className="text-center px-8">
                        <p className="text-xl font-medium text-amber-100 leading-relaxed">
                          {joke.punchline}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Action Button */}
            <div className="flex justify-center mt-12 pt-8 border-t border-amber-400/10">
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="group relative px-8 py-3 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-900 font-medium tracking-wide text-sm uppercase transition-all duration-300 hover:from-amber-400 hover:to-yellow-400 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden shadow-lg hover:shadow-amber-400/25"
              >
                <span className="relative z-10">
                  {loading ? "Please Wait" : "Another, Please"}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-amber-400 transform translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
              </button>
            </div>
          </div>
        </div>

        {/* Elegant Footer */}
        <div className="text-center mt-8">
          <p className="text-xs text-slate-400 font-light tracking-wider">
            Sourced from the finest collections of wit
          </p>
        </div>
      </div>
    </div>
  );
};
