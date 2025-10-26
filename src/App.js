import AuthPage from "./pages/Auth/Auth";
import Home from "./pages/Home/Home";
import PageNotFound from "./pages/PageNotFound/PageNotFound";
import UsersPage from "./pages/Users/Users";
import "./styles/main.scss";
import Layout from "./templates/Layout";
import { Route, BrowserRouter, Routes, Navigate } from "react-router-dom";
import { ErrorBoundary } from "./molecules/ErrorBoundary/ErrorBoundary";
import { Provider, useSelector } from "react-redux";
import { store } from "./redux/store";
import { Suspense } from "react";

function withAuth(WrappedComponent) {
  return function AuthValidation(props) {
    const path = window.location.pathname;
    let isAuthenticated = null;
    const userData = useSelector((state) => state.userData);
    if (userData && userData?.token && userData?.isLoggedIn) {
      isAuthenticated = true;
    } else {
      isAuthenticated = false;
    }

    if (path === "/auth" && isAuthenticated) {
      return <Navigate to="/" replace />;
    }

    if (!isAuthenticated && path !== "/auth") {
      return <Navigate to="/auth" replace />;
    }
    return <WrappedComponent {...props} />;
  };
}

function App() {
  const Users = withAuth(UsersPage);
  const Auth = withAuth(AuthPage);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ErrorBoundary>
        <Provider store={store}>
          <BrowserRouter>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" Component={() => <Home />} />
                <Route path="/users">
                  <Route index Component={() => <Users />} />
                </Route>
                <Route path="auth" Component={() => <Auth />} />
                <Route path="*" Component={() => <PageNotFound />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </Provider>
      </ErrorBoundary>
    </Suspense>
  );
}

export default App;
