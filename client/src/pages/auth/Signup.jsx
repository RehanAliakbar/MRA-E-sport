import { Link, useNavigate } from "react-router-dom";
import {Button} from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { createContext, useState } from "react";
import { signupUser } from "../../services/AuthApi";
import { useContext } from "react";
import { AuthContext } from "../../contexts/AuthContext";
const Signup = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const { user, setUser } = useContext(AuthContext);

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);

      const res = await signupUser(formData);
      console.log(res.data);
      setUser(res.data.user);
      setLoading(false);
      navigate("/");
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center text-white">
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="bg-primary/20 w-full max-w-md p-8 rounded-2xl">
          <h1 className="text-3xl font-bold mb-6 text-center">Signup</h1>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <Input
              type={"text"}
              placeholder={"Enter username"}
              name={"username"}
              change={handleChange}
            />
            <Input
              type={"email"}
              placeholder={"Enter email"}
              name={"email"}
              change={handleChange}
            />
            <Input
              type={"password"}
              placeholder={"Enter password"}
              name={"password"}
              change={handleChange}
            />
            <Button style={"w-full"} text={"Signup"} />
          </form>
          <p className="mt-5 text-zinc-400 text-center">
            Already have an account
            <Link to="/login" className="text-secondary ml-2">
              Login
            </Link>
          </p>
        </div>
      )}
    </div>
  );
};
export default Signup;
