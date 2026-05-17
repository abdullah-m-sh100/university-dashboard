import { Fa1 } from "react-icons/fa6";
import { useRoutes } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import { routes } from "./Router/routes";


const App = () => {
  const element = useRoutes(routes);
  return (
    <>
      <ScrollToTop />
      {element}
    </>
  );
};

export default App;