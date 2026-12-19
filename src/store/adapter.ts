import type { AuthStateAdapter } from "@bbrighter/auth-module/auth";
import type { UserStateAdapter } from "@bbrighter/auth-module/users";
import { useAtom, useAtomValue } from "jotai";
import { useLocation as useLocationWouter } from "wouter";
import {
	authApiAtom,
	piidAtom,
	productInstancesAtom,
	productInstancesLoadedAtom,
	productKeyAtom,
	tokenAtom,
	userApiAtom,
	userNameAtom,
	usersAtom,
} from "./atoms.app";

export const useAuthStateAdapter = (): AuthStateAdapter => {
	const [token, setToken] = useAtom(tokenAtom);
	const authApi = useAtomValue(authApiAtom);
	const [userName, setUserName] = useAtom(userNameAtom);

	const [instances, setInstances] = useAtom(productInstancesAtom);
	const [isLoaded, setIsLoaded] = useAtom(productInstancesLoadedAtom);
	const productKey = useAtomValue(productKeyAtom);
	const [location, navigate] = useLocationWouter();

	return {
		useToken: () => ({ token, setToken }),
		useAuthApi: () => authApi,
		useUserName: () => ({ userName, setUserName }),
		useProductInstances: () => ({
			instances,
			setInstances,
			isLoaded,
			setIsLoaded,
		}),
		useProductKey: () => productKey,
		useLocation: () => ({ location, navigate }),
	};
};

export const useUserManagementAdapter = (): UserStateAdapter => {
	const [users, setUsers] = useAtom(usersAtom);
	const api = useAtomValue(userApiAtom);
	const piid = useAtomValue(piidAtom);

	return {
		useUsers: () => ({ users, setUsers }),
		useApi: () => api,
		usePiid: () => piid,
	};
};
