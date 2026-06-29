import { Link, useNavigate } from "react-router-dom";
import { API } from "../../services/api";
import { useState } from "react";
import { useContext } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import {Button} from "../../components/ui/Button";
import Input from "../../components/ui/Input";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState(null)

  const { user, setUser } = useContext(AuthContext);

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      console.log(formData)
      const response = await API.post("/auth/login", formData);
      console.log(response.data.user);
      setUser(response.data.user);

      navigate("/");
    } catch (err) {
      console.log(err.response.data);
      setError(err.response.data);
    } finally {
      setLoading(false);
    }
  };

  

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg text-text">

    

      <div className="bg-primary/20 w-full max-w-md p-8 rounded-2xl">
        <h1 className="text-3xl font-bold text-center mb-6">Login</h1>
       {
        error && ( <p className="text-center text-xl text-accent/70 mb-5">please enter a valid password</p>)
       }
        <form className="space-y-4" onSubmit={handleSubmit}>
          <Input
            type={"email"}
            placeholder={"Enter your email"}
            value={formData.email}
            change={handleChange}
            name={"email"}
          />
          <Input
            type={"password"}
            placeholder={"Enter your password"}
            value={formData.password}
            change={handleChange}
            name={"password"}
          />
          <Button text={"Login"} style={"w-full"} />
        </form>

        <p className="mt-5 text-center text-zinc-400">
          Don't have an account
          <Link to="/signup" className="text-secondary ml-2">
            Signup
          </Link>
        </p>
      </div>
    </div>
  );
};
export default Login;
