// src/store/userSlice.ts
import {
  LoginPayload,
  RegisterPayload,
  UserState,
} from "@/app/interfaces/User";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: UserState = {
  users: [],
  currentUser: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    registerUser: (state, action: PayloadAction<RegisterPayload>) => {
      const { name, email, password } = action.payload;

      // Verificar si el email ya existe
      const exists = state.users.find((u) => u.email === email);
      if (exists) {
        throw new Error("El email ya está registrado");
      }

      state.users.push({ name, email, password });
    },
    loginUser: (state, action: PayloadAction<LoginPayload>) => {
      const { email, password } = action.payload;

      const user = state.users.find(
        (u) => u.email === email && u.password === password
      );
      if (!user) {
        throw new Error("Email o contraseña incorrecta");
      }

      state.currentUser = { name: user.name, email: user.email }; // omitimos password
    },
    logoutUser: (state) => {
      state.currentUser = null;
    },
  },
});

export const { registerUser, loginUser, logoutUser } = userSlice.actions;
export default userSlice.reducer;
