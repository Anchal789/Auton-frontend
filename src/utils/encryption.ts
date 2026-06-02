import CryptoJS from "crypto-js";

const SECRET =
	import.meta.env.VITE_ENCRYPTION_SECRET || "qasist_secret_key_2024";

export const encrypt = (data: unknown): string => {
	return CryptoJS.AES.encrypt(JSON.stringify(data), SECRET).toString();
};

export const decrypt = <T>(cipher: string): T | null => {
	try {
		const bytes = CryptoJS.AES.decrypt(cipher, SECRET);
		const decrypted = bytes.toString(CryptoJS.enc.Utf8);
		if (!decrypted) return null;
		return JSON.parse(decrypted) as T;
	} catch {
		return null;
	}
};
