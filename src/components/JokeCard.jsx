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
      console.log(res.data);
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
    <>
      <div className="w-full h-screen bg-amber-600 flex items-center justify-center">
        <div className="w-[700px] h-[330px] bg-amber-50 rounded-2xl shadow-lg p-6 flex flex-col justify-between">
          <h2
            className="flex justify-center text-4xl font-extrabold text-amber-900 uppercase tracking-tight mb-6"
            style={{
              transform: "scaleY(1.4)",
              letterSpacing: "-0.03em",
              lineHeight: "1.05",
              fontStretch: "expanded",
            }}
          >
            Random Joke Generator
          </h2>
          {loading ? (
            <h2 className="flex justify-center">Loading...</h2>
          ) : (
            <>
              <h3 className="flex justify-center font-medium mb-3 tracking-tight">
                Joke Type : {joke.type}
              </h3>
              <h2 className="flex justify-center font-extrabold text-2xl">
                {joke.setup}
              </h2>
              <h3 className="flex justify-center font-semibold text-xl tracking-tight">
                PunchLine : {joke.punchline}
              </h3>
            </>
          )}
          <button
            onClick={handleSubmit}
            className="mt-4 bg-amber-600 hover:bg-amber-700 text-white py-2 rounded-lg font-semibold transition-all"
          >
            Click Me
          </button>
        </div>
      </div>
    </>
  );
};
