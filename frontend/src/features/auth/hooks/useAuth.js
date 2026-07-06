import { currentUser, loginUser, registerUser } from "../services/auth.api";
import { useDispatch } from "react-redux";
import { setAccessToken, setLoading, setUser } from "../state/auth.slice";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const registerAuth = async ({ username, email, password }) => {
    const data = await registerUser({ username, email, password });
    dispatch(setUser(data.data.user));
    dispatch(setAccessToken(data.data.accessToken));
  };
  const loginAuth = async ({ email, password }) => {
    const data = await loginUser({ email, password });

    dispatch(setUser(data.data.user));
    dispatch(setAccessToken(data.data.accessToken));
  };

  const handleLoginSubmit = async (data) => {
    const { email, password } = data;
    await loginAuth({ email, password });
  };

  const handleRegisterSubmit = async (data) => {
    const { username, email, password } = data;
    await registerAuth({ username, email, password });
  };

  return {
    registerAuth,
    loginAuth,
    handleLoginSubmit,
    navigate,
    errors,
    register,
    handleSubmit,
    handleRegisterSubmit,

  };
};

export default useAuth;
