import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./AppRoutes";
import { ScrollToTop } from "./components";

import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary";
import { Provider as ReduxProvider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import store, { persistor } from "./store";
import "./styles/index.scss";
import UserProvider from "./components/UserProvider/UserProvider";

function App() {
  return (
    <ReduxProvider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ErrorBoundary>
          <BrowserRouter>
            <UserProvider />
            <ScrollToTop>
              <AppRoutes />
            </ScrollToTop>
          </BrowserRouter>
        </ErrorBoundary>
      </PersistGate>
    </ReduxProvider>
  );
}

export default App;
