import { useParams } from "react-router-dom";
import { checkJoin, getSingleGame } from "../../services/GameApi";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";

import { joinTournament } from "../../services/GameApi";
import { AuthContext } from "../../contexts/AuthContext";

const TournamentDetail = () => {
  const { user, setUser } = useContext(AuthContext);
  const [error, setError] = useState(null);

  const [join, setJoin] = useState(false);
  const [gameData, setGameData] = useState({});
  const [entry, setEntry] = useState(null);
  const [loading, setLoading] = useState(false);
  const [inputData, setInputData] = useState({
    teamName: "",
    gameUID: "",
    mob: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setInputData({
      ...inputData,
      [e.target.name]: e.target.value,
    });
  };

  const { id } = useParams();

  useEffect(() => {
    const getGameData = async () => {
      try {
        setLoading(true);
        const res = await getSingleGame(id);
        console.log(res.game);
        setGameData(res.game);
        setEntry(res.game.entry);

        setLoading(false);
      } catch (error) {
        console.log(error.response.data.message);
      } finally {
        setLoading(false);
      }
    };

    const checkIsJoined = async () => {
      setLoading(true);

      const isJoin = await checkJoin(id);

      if (
        (await isJoin.data.message) === "You have already joined this match."
      ) {
        setJoin(true);
      }

      setLoading(false);
    };

    setLoading(false);
    getGameData();
    checkIsJoined();
  }, [id]);

  const handleSubmit = async (e) => {
    if (!user) {
      alert("Please login to join match");
      return navigate("/login");
    }
    e.preventDefault();
    try {
      setLoading(true);
      const res = await joinTournament(inputData, id);
      setUser({ ...user, wallet: res.data.userInfo.wallet });
      setLoading(false);
      navigate("/");
    } catch (error) {
      console.log(error.response.data.message);
      setError(error.response.data.message);
    }
  };

  if (error) {
    alert(error);
    navigate("/wallet");
  }

  return (
    <>
      {loading ? (
        <section className="min-h-screen w-full flex items-center justify-center">
          <p>Loading...</p>
        </section>
      ) : (
        <section className="min-h-screen w-full p-5 flex flex-col h-fit text-text relative bg-bg">
          <div className="max-w-7xl mx-auto grid grid-cols-1  md:grid-cols-2 md:gap-10">
            <div className=" overflow-auto">
              <img
                src={gameData.img}
                alt={gameData.title}
                className="w-full 
              object-cover
              rounded-2xl "
              />

              <div className="mt-6">
                <h1 className="text-4xl text-center font-bold">
                  {gameData.title}
                </h1>
                <div className="mt-6  text-zinc-300 uppercase flex gap-5 items-center justify-center flex-wrap">
                  <p className="border border-primary/40  inline-block p-3 rounded-lg">
                    prize:
                    <span className="text-secondary font-bold text-l">
                      {gameData.prize}
                    </span>
                  </p>
                  <p className="border border-primary/40 inline-block p-3 ml-2 rounded-lg">
                    entry:
                    <span className="text-secondary font-bold text-l">
                      {gameData.entry}
                    </span>
                  </p>
                  <p className="border border-primary/40 inline-block py-3 px-5 ml-2 rounded-lg">
                    time:
                    <span className="text-secondary font-bold text-l">
                      {new Date(gameData.time).toLocaleString("IN-en")}
                    </span>
                  </p>
                  <p className="border border-primary/40 inline-block p-3 ml-2 rounded-lg">
                    mode:
                    <span className="text-secondary font-bold text-l">
                      {gameData.mode}
                    </span>
                  </p>
                  
                  <p className="border border-primary/40 inline-block p-3 ml-2 rounded-lg">
                    Total Slot: 
                    <span className="text-secondary font-bold text-l">
                      {" " + gameData.slot}
                    </span>
                  </p>
                  <p className="border border-primary/40 inline-block p-3 ml-2 rounded-lg">
                    Remain Slot: 
                    <span className="text-secondary font-bold text-l">
                      {" " + gameData.remainSlot}
                    </span>
                  </p>

                </div>
              </div>
            </div>

            {/* Form Section */}

            <div className="w-full p-5 bg-card h-fit rounded-lg  ">
              <h1 className="text-3xl space-y-5 font-bold text-center text-taupe-50">
                Join Match
              </h1>
              <form
                onSubmit={handleSubmit}
                className="bg-card mt-5 rounded-lg flex flex-col gap-5"
              >
                <Input
                  placeholder={"Team name"}
                  value={inputData.teamName}
                  change={handleChange}
                  name={"teamName"}
                />
                <Input
                  placeholder={"Game UID"}
                  value={inputData.gameUID}
                  change={handleChange}
                  name={"gameUID"}
                />
                <Input
                  placeholder={"Mobile number"}
                  value={inputData.mob}
                  change={handleChange}
                  name={"mob"}
                />
                <Button
                  text={
                    loading ? "Joining" : join ? "Already Joined" : "Join Now"
                  }
                  style={`mt-5 font-bold text-xl ${join ? "cursor-not-allowed hover-none" : "cursor-pointer"} `}
                  disabled={join}
                />
              </form>
            </div>
          </div>
          <div className="w-full mt-5 text-neutral-400 ">
            <h1 className="text-4xl text-text font-bold text-center">Rules</h1>
            <p className="mt-2 text-sm text-center">
              {" "}
              {gameData.rules
                ? gameData.rules
                : "There are no rules mentioned"}{" "}
            </p>
          </div>
        </section>
      )}
    </>
  );
};
export default TournamentDetail;
