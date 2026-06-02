import { create } from "zustand";
import { AuthUser, UseAuthUser } from "../types/Auth";
import { clearAllAuth, clearSession, loadAuthFromLocal } from "../utils/session";

const emptyUser = {
	uuid: "",
	email: "",
	photoUrl: "",
	name: null,
	firstName: null,
	lastName: null,
	emailVerified: false,
};

const savedUser = loadAuthFromLocal();
const hasRefreshToken = !!localStorage.getItem("qasist_refresh");

export const useAuth = create(
	(set): UseAuthUser => ({
		user: savedUser ?? emptyUser,
		isLoggedIn: !!savedUser && hasRefreshToken,

		setAuthUser: (auth: AuthUser) =>
			set({
				user: auth.user,
				isLoggedIn: auth.isLoggedIn ?? false,
			}),

		logout: () => {
			clearSession();
			clearAllAuth();
		},
	}),
);
