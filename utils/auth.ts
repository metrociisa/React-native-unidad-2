import AsyncStorage from "@react-native-async-storage/async-storage";

export const login = async (email: string) => {
  await AsyncStorage.setItem("user", email);
};

export const logout = async () => {
  await AsyncStorage.removeItem("user");
};

export const getUser = async () => {
  return await AsyncStorage.getItem("user");
};
