import "@/store/initialize";
import ReactDOM from "react-dom/client";
import App from "@/App";
import { setupNavigation } from "@/routes/navigation";
import { router } from "@/routes/router";
import { PATHS } from "@/routes/paths";
import { applyTheme, getTheme } from "@/shared/theme";

const isAuthPage = router.state.matches.some(
  ({ route }) => route.path === PATHS.AUTH,
);
applyTheme(isAuthPage ? "dark" : getTheme());
setupNavigation();

const root: ReactDOM.Root = ReactDOM.createRoot(
  document.getElementById("root")!,
);
root.render(<App />);
