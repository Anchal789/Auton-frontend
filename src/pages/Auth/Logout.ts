import axios from "axios";
import { useAuth } from "../../store/useStore";

const useLogout = () => {
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await axios.post(`${import.meta.env.VITE_BASE_URL}/auth/logout`);
    } catch (error) {
      console.log(error);
    } finally {
      logout();
      window.location.href = "/login";
    }
  };

  return handleLogout;
};

export default useLogout;