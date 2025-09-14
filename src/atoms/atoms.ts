import { UserInfo } from "./types/atomstypes";
import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";

export const userAtom = atomWithStorage<UserInfo | null>("user", null);

export const jwtAtom = atomWithStorage<string | null>("jwt", null);

export const addrAtom = atom<string | null>(null);

export const selectedRoomIdAtom = atom<number | null>(null);
