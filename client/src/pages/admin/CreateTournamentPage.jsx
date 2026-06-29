import { useState } from "react";

import { API } from "../../services/api";
import { createGame } from "../../services/GameApi";
import Input from "../../components/ui/Input";

import {Button} from "../../components/ui/Button";

const CreateTournamentPage = () => {
  const [formData, setFormData] = useState({
    title: "",
    teams: "",
    gameName:"",
    entry: "",
    prize: "",
    time: "",
  });
  const [img, setImg] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImg = (e) => {
    setImg(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const gameData = new FormData();

      gameData.append("img", img);
      gameData.append("title", formData.title);
      gameData.append("teams", formData.teams);
      gameData.append("gameName", formData.gameName);
      gameData.append("mode", formData.mode);
      gameData.append("entry", formData.entry);
      gameData.append("prize", formData.prize);
      gameData.append("date", formData.date);
      gameData.append("time", formData.time);

      await createGame(gameData);

      alert("Game created");
      setLoading(false);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg text-white p-5">
      <div className="bg-primary/10 max-w-2xl mx-auto p-8 rounded-2xl ">
        <h1 className="text-3xl font-bold mb-8">Create Tournament</h1>
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            type={"text"}
            placeholder={"Title"}
            value={formData.title}
            change={handleChange}
            name={"title"}
          />
          <Input
            type={"text"}
            placeholder={"Game name | EX Free fire | BGMI"}
            value={formData.gameName}
            change={handleChange}
            name={"gameName"}
          />
          <Input
            type={"text"}
            placeholder={"Game mode"}
            value={formData.mode}
            change={handleChange}
            name={"mode"}
          />

          <Input
            type={"number"}
            placeholder={"Teams"}
            value={formData.teams}
            change={handleChange}
            name={"teams"}
          />

          <Input
            type={"number"}
            placeholder={"entry"}
            value={formData.entry}
            change={handleChange}
            name={"entry"}
          />

          <Input
            type={"text"}
            placeholder={"prize"}
            value={formData.prize}
            change={handleChange}
            name={"prize"}
          />

          <Input
            type={"date"}
            placeholder={"date"}
            value={formData.date}
            change={handleChange}
            name={"date"}
          />
          <Input
            type={"time"}
            placeholder={"time"}
            value={formData.time}
            change={handleChange}
            name={"time"}
          />

          <input
            type="file"
            onChange={handleImg}
            name="img"
            className="w-full"
          />

          <Button
            style={"w-full "}
            text={loading ? "Creating" : "Create Tournament"}
          />
        </form>
      </div>
    </div>
  );
};
export default CreateTournamentPage;
