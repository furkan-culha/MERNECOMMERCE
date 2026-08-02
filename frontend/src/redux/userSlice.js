import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: {},
  isAuth: false,
  loading: false,
};

export const register = createAsyncThunk("register", async (data, { rejectWithValue }) => {
  const requestOptions = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
    credentials: 'include',
  }

  try {
    const response = await fetch(`http://localhost:4000/register`, requestOptions);
    const res = await response.json();
    
    if (!response.ok) {
      return rejectWithValue(res?.message || "Kayıt başarısız");
    }
    
    return res;
  } catch (error) {
    return rejectWithValue(error.message || "Bir hata oluştu");
  }
});
export const login = createAsyncThunk("login", async (data, { rejectWithValue }) => {
  const requestOptions = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({email: data.email, password: data.password})
  }
  
  try {
    const response = await fetch(`http://localhost:4000/login`, requestOptions);
    const res = await response.json();
    
    if (!response.ok) {
      return rejectWithValue(res?.message || "Login başarısız");
    }
    
    if (res.token !== undefined) {
      localStorage.setItem("token", res?.token)
    }
    
    return res;
  } catch (error) {
    return rejectWithValue(error.message || "Bir hata oluştu");
  }
})

export const forgotPassword = createAsyncThunk("forgotPassword", async (email) => {
  const requestOptions = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body:JSON.stringify({email})
  }
  const response = await fetch(`http://localhost:4000/forgotPassword`,requestOptions);

  let res = await response.json();
   return res;
});

export const resetPassword = createAsyncThunk("resetPassword", async (params) => {
  const requestOptions = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body:JSON.stringify({password : params.password})
  }
  const response = await fetch(`http://localhost:4000/reset/${params.token}`,requestOptions);

  let res = await response.json();
   return res;
});
export const profile = createAsyncThunk("profile", async (_, { rejectWithValue }) => {
  const token = localStorage.getItem("token");
  try {
    const response = await fetch(`http://localhost:4000/me`, {
      headers: {
        authorization: `Bearer ${token}`
      }
    });
    
    if (!response.ok) {
      const error = await response.json();
      return rejectWithValue(error?.message || "Profil yükleme başarısız");
    }
    
    return await response.json();
  } catch (error) {
    return rejectWithValue(error.message || "Bir hata oluştu");
  }
});


export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(register.pending, (state, action) => {
        state.loading = true
        state.isAuth = false
    })
     builder.addCase(register.fulfilled, (state, action) => {
        state.loading = false
        state.isAuth = true
        state.user = action.payload
        try {
          if (action.payload && action.payload.token) {
            localStorage.setItem('token', action.payload.token)
          }
        } catch (e) {
          // ignore localStorage errors in some environments
        }
    })
    builder.addCase(register.rejected, (state, action) => {
        state.loading = false
        state.isAuth = false
        state.user = {}
    })
      builder.addCase(login.pending, (state) => {
      state.loading = true;
      state.isAuth = false;
    });

    builder.addCase(login.fulfilled, (state, action) => {
      state.loading = false;
      state.isAuth = true;
      state.user = action.payload;
    });
    builder.addCase(login.rejected, (state, action) => {
      state.loading = false;
      state.isAuth = false;
      state.user = {}
    });
    builder.addCase(profile.pending, (state) => {
      state.loading = true;
      state.isAuth = false;
    });

    builder.addCase(profile.fulfilled, (state, action) => {
      state.loading = false;
      state.isAuth = true;
      state.user = action.payload;
    });
    builder.addCase(profile.rejected, (state, action) => {
      state.loading = false;
      state.isAuth = false;
      state.user = {}
    });
        builder.addCase(resetPassword.pending, (state, action) => {
      state.loading = false;

    });
    builder.addCase(resetPassword.fulfilled, (state, action) => {
      state.loading = false;
  
    });
    builder.addCase(forgotPassword.pending, (state, action) => {
      state.loading = false;

    });
    builder.addCase(forgotPassword.fulfilled, (state, action) => {
      state.loading = false;
  
    });
  },
});

 export const {} = userSlice.actions;

export default userSlice.reducer;
