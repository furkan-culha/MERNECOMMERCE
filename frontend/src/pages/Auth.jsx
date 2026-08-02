import { useEffect, useState } from "react";
import Input from "../components/Input";
import Button from "../components/Button";
import { useDispatch, useSelector } from "react-redux";
import { register, login } from "../redux/userSlice";
import { useNavigate } from "react-router-dom";

const Auth = () => {
  const [signUp, setSignUp] = useState(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    file: "",
  });
  const [preview, setPreview] = useState(
    "https://cdn-icons-png.flaticon.com/512/6522/6522516.png",
  );
  const registerFunc = () => {
    dispatch(register(data));
    console.log("çalıştı register");
  };

  const loginFunc = () => {
    dispatch(login(data));
    console.log("çalıştı login");
  };

  const handleChange = (e) => {
    if (e.target.name == "avatar") {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.readyState === 2) {
          setData((prev) => ({ ...prev, avatar: reader.result }));
          setPreview(reader.result);
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    } else {
      setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    }
  };

  useEffect(() => {
    if (token) {
      navigate("/");
    }
  });

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-1/3 -mt-10 border p-4  rounded-md">
        <div className="text-2xl">
          {signUp ? "Kayıt Ol" : "Giriş Yap"}

          <div>
            {signUp && (
              <Input
                onChange={handleChange}
                value={data.name}
                type={"text"}
                name={"name"}
                id={""}
                placeholder={"Ad"}
              />
            )}
            <Input
              onChange={handleChange}
              value={data.email}
              type={"text"}
              name={"email"}
              id={""}
              placeholder={"Email"}
            />
            <Input
              onChange={handleChange}
              value={data.password}
              type={"password"}
              name={"password"}
              id={""}
              placeholder={"Şifre"}
            />
            {signUp && (
              <div className="flex items-center gap-2">
                <img className="w-10 h-10 rounded-full" src={preview} alt="" />
                <Input
                  onChange={handleChange}
                  type={"file"}
                  name={"avatar"}
                  id={""}
                  placeholder={""}
                />
              </div>
            )}
            <div
              className="text-red-500 text-sm cursor-pointer my-2"
              onClick={() => setSignUp(!signUp)}
            >
              {signUp ? "Giriş Yap" : "Kayıt Ol "}
            </div>

            <div
              className="text-red-500 text-sm cursor-pointer my-2"
              onClick={() => (window.location = "/forgot")}
            >
              Şifremi Unuttum
            </div>
          </div>

          <Button
            text={signUp ? "Kayıt Ol" : "Giriş Yap"}
            onClick={signUp ? registerFunc : loginFunc}
          />
        </div>
      </div>
    </div>
  );
};

export default Auth;
