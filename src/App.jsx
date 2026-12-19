import { Routes, Route } from "react-router-dom";

import PublicRoutes from "./routes/PublicRoutes";
import CandidateRoutes from "./routes/CandidateRoutes";
import RecruiterRoutes from "./routes/RecruiterRoutes";

import NotFound from "./pages/public/NotFound";

function App() {
  const allRoutes = [
    ...PublicRoutes,
    ...CandidateRoutes,
    ...RecruiterRoutes,
  ];

  return (
    <Routes>
      {allRoutes.map((route) => (
        <Route
          key={route.path}
          path={route.path}
          element={route.element}
        />
      ))}

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;