import { useContext, useRef, useState } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import { Button } from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { RiPencilLine } from "react-icons/ri";
import { updateUser } from "../../services/AuthApi";
const EditProfile = () => {
  const { user } = useContext(AuthContext);
  const imgRef = useRef();
  const [loading, setLoading] = useState(false);

  const [data, setData] = useState({
    username: "",
    email: "",
    password: "",
    newPassword: "",
  });

  const [img, setImg] = useState(null);
  const [previewImg, setPreviewImg] = useState("");

  const handleImgChange = () => {
    imgRef.current.click();
  };

  const handleImg = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImg(file);
      setPreviewImg(URL.createObjectURL(file));
      console.log(img);
    }
  };

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleUpdate = () => {
    setLoading(true);
    const formData = new FormData();
    formData.append("img", img);
    formData.append("username", data.username);
    formData.append("email", data.email);
    formData.append("password", data.password);
    formData.append("newPassword", data.newPassword);

    const updateMe = async () => {
      try {
        const res = await updateUser(formData);

        console.log(res);
        setLoading(false);
      } catch (error) {
        console.log(error.response.data.message);

        alert(error.response.data.message);
        setLoading(false);
      } finally {
        setLoading(false);
      }
    };

    updateMe();
  };

  return (
    <section>
      <div className="w-[80%] bg-primary/20 rounded-2xl min-h-120 m-auto flex flex-col p-5 items-center ">
        <div className="h-40 w-40 border border-primary rounded-full  ">
          <input
            name="img"
            ref={imgRef}
            type="file"
            hidden
            value={data.img}
            onChange={handleImg}
          />
          <img
            onClick={handleImgChange}
            src={img ? previewImg : user ? user.img : "./public/profile.svg"}
            className="image"
            alt=""
          />
        </div>

        <div className="w-full h-full p-5 mt-10 ">
          <div className=" grid grid-cols-2 gap-5 mt-5 ">
            <div>
              <Input
                name={"username"}
                placeholder={user ? user.username : ""}
                change={handleChange}
              />
            </div>
            <div>
              <Input
                name={"email"}
                placeholder={user ? user.email : ""}
                change={handleChange}
              />
            </div>
          </div>
          <div className=" grid grid-cols-2 gap-5 mt-5 ">
            <div>
              <Input
                name={"password"}
                placeholder={"Old  password"}
                change={handleChange}
              />
            </div>
            <div>
              <Input
                name={"newPassword"}
                placeholder={"New password"}
                change={handleChange}
              />
            </div>
          </div>

          <div className="w-full flex justify-center mt-5">
            <Button
              click={handleUpdate}
              text={
                loading ? (
                  "Updating..."
                ) : (
                  <>
                    <span>Save Changes</span> <RiPencilLine />
                  </>
                )
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
};
export default EditProfile;
