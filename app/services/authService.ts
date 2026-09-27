import AsyncStorage from "@react-native-async-storage/async-storage";
import { fetchAPI } from "../api/apiClient";
import API_ENDPOINTS from "../api/apiEndPoints";

const TOKEN_KEY = 'auth_token';

interface LoginPayload {
  // userName: string;
  phone: string;
  password: string;
}

interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface AuthResponse {
  statuscode: number;
  // token?: string;
  message?: string;
  // user: { id: number; name: string; email: string };
  data: {
    token?: string;
    user: {
      _id: string;
      user_id: string;
      patient_id: string;
      first_name: string;
      phone: string;
      role: string;
      user_role?: string;
    };
  }
}

const AuthService = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    // console.log("Sending LOGIN request:", payload);

    // const userName = payload.userName.trim();
    // const firstName = userName.split(' ')[0];

    // const loginPayload = {
    //     first_name: firstName,
    //     user_name: userName,
    //     password: payload.password
    // };

    const response = await fetchAPI<AuthResponse>(API_ENDPOINTS.LOGIN, {
      method: 'POST',
      // body: loginPayload,
      body: {
        first_name: payload.phone,
        phone: payload.phone,
        password: payload.password,
        role: "patient",
        app_type: "patient",
      },
    });
    // console.log("PATIENT LOGIN response:", JSON.stringify(response, null, 2));

    // if (response?.token) {
    //     await AsyncStorage.setItem(TOKEN_KEY, response.token);
    // }

    // console.log("LOGIN response:", response);

    const token = response?.data?.token;
    // const userId = response?.data?.user?._id;
    const user = response?.data?.user;
    const userId = user?.user_id;
    const patientId = user?.patient_id;

    if (token && userId) {
      await AsyncStorage.setItem(TOKEN_KEY, token);
      await AsyncStorage.setItem("user_id", userId);
      await AsyncStorage.setItem("patient_id", patientId);
      await AsyncStorage.setItem("user_role", "patient");

      // console.log("✅ Patient login success");
      // console.log("✅ Token stored:", token);
      // console.log("✅ User ID stored:", userId);
      // console.log("✅ Patient ID stored:", patientId);
    } else {
      console.error("❌ Token or User ID missing in login response");
    }

    return response;
  },

  async register(payload: RegisterPayload): Promise<AuthResponse> {

    // console.log("Sending REGISTER request:", payload);
    // console.log("Register endpoint:", API_ENDPOINTS.REGISTER);

    const transformedPayload = {
      first_name: payload.firstName,
      last_name: payload.lastName,
      email: payload.email,
      password: payload.password,
      confirm_password: payload.confirmPassword
    };

    const response = await fetchAPI<AuthResponse>(API_ENDPOINTS.REGISTER, {
      method: 'POST',
      body: transformedPayload,
    });

    // console.log("✅ [AuthService] REGISTER response:", JSON.stringify(response, null, 2));
    return response;
  },

  async logout() {
    await AsyncStorage.removeItem(TOKEN_KEY);
    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("user_id");
    await AsyncStorage.removeItem("userId");
    await AsyncStorage.removeItem("patient_id");
    await AsyncStorage.removeItem("user_role");
  },

  async getToken(): Promise<string | null> {
    return await AsyncStorage.getItem(TOKEN_KEY);
  },

  async isAuthenticated(): Promise<boolean> {
    const token = await AsyncStorage.getItem(TOKEN_KEY);
    return !!token;
  },
};

export default AuthService;