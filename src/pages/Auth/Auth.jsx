import { useState } from "react";
import Card from "../../molecules/Card/Card";
import { Link, redirect, useSearchParams } from "react-router-dom";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import "./_style.scss";
import CustomInput from "../../atoms/Input/Input";
import { CustomButton } from "../../atoms/Button/Button";
import CustomCheckbox from "../../atoms/Checkbox/Checkbox";
import { fetchAPI } from "../../utils/fetchApi";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../../redux/userDataSlice";
import { InputValidation } from "../../utils/formValidation";
import { EMAIL_VALIDATE_REGEX, isEmptyObject, setLocalStorage } from "../../utils/helpers";

const validationRules = {
  username: {
    required: true,
    minLength: 3,
    regex: false,
    msg: "Username must be at least 3 characters long.",
  },
  email: {
    required: true,
    regex: EMAIL_VALIDATE_REGEX,
    msg: "Please enter a valid email address.",
  },
  password: {
    required: true,
    minLength: 6,
    msg: "Password must be at least 6 characters long.",
    regex: false,
  },
};

const Auth = () => {
  const mode = useSearchParams()[0].get("mode") || "login";
  const isLogin = mode.toLowerCase() === "login";
  if (mode !== "login" && mode !== "signup") {
    window.history.replaceState({}, "", "/auth?mode=login");
  }
  const userData = useSelector((state) => state.userData);

  if (userData && userData.token && userData.isLoggedIn) {
    redirect("/");
  }
  const dispatch = useDispatch();
  const modeText = isLogin ? "Login" : "Sign Up";
  const [formData, setFormData] = useState({
    email: "dummy@example.com",
    username: "dummyUser",
    password: "dummyPassword",
  });
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const authHandler = async (e) => {
    e.preventDefault();
    const validationErrors = InputValidation(formData, validationRules);
    if (isEmptyObject(validationErrors) === false) {
      console.log("Validation Errors: ", validationErrors);
      setErrors(validationErrors);
      return;
    }
    const body = {  
      email: isLogin ? "eve.holt@reqres.in" : formData.email,
      password: isLogin ? "cityslicka" : formData.password,
      ...(!isLogin && { username: formData.username }),
    };
    const { data, status } = await fetchAPI(`/${isLogin ? "login" : "register"}`, {
      method: "POST",
      body: JSON.stringify(body),
      headers: { "Content-Type": "application/json" },
    });
    console.log("Auth Response: ", data, status, formData);
    if (data.token && data.token.length > 0 && (status === 200 || status === 201)) {
      setLocalStorage("user", { token: data.token, email: formData.email, username: formData.username ?? "Gary Jess" });
      dispatch(setUserData({ email: formData.email, token: data.token, username: formData.username ?? "Gary Jess" }));
    }
  };

  const onInputChange = (e, field) => {
    setFormData({ ...formData, [field]: e.target.value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: null });
    }
  };
  const header = <h4 className="auth-card__header">{modeText}</h4>;
  const body = (
    <section className="auth-card__body">
      <form>
        {mode === "signup" && (
          <CustomInput
            type="text"
            placeholder="Username"
            value={formData.username}
            onChange={(e) => onInputChange(e, "username")}
            prefix={<UserOutlined />}
            status={errors.username ? "error" : ""}
            errorMessage={errors.username}
          />
        )}
        <CustomInput
          type="text"
          placeholder="Enter your email"
          value={formData.email}
          onChange={(e) => onInputChange(e, "email")}
          prefix={<UserOutlined />}
          status={errors.email ? "error" : ""}
          errorMessage={errors.email}
        />
        <CustomInput
          type="Password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) => onInputChange(e, "password")}
          prefix={<LockOutlined />}
          status={errors.password ? "error" : ""}
          errorMessage={errors.password}
        />
        <CustomCheckbox
          checked={rememberMe}
          onChange={(e) => setRememberMe(e.target.checked)}
          className="mb-md"
          label="Remember me"
        />
        <CustomButton onClick={authHandler} value={modeText} />
      </form>
    </section>
  );
  const footer = (
    <footer className="auth-card__footer mt-md font-sm text-right">
      <span className="font-sm">{isLogin ? "New user?" : "Already have an account?"}</span>
      <Link to={`/auth?mode=${isLogin ? "signup" : "login"}`}> {isLogin ? "Sign up" : "Login"}</Link>
    </footer>
  );
  return <Card className="auth-card" header={header} body={body} footer={footer} />;
};

export default Auth;
