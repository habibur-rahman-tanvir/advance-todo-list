import { RouterProvider } from "react-router";
import { router } from "./router";
import AppContext from "./contexts/AppContext";

const App = () => {
  return (
    <AppContext>
      <RouterProvider router={router} />
    </AppContext>
  );
};

export default App;
