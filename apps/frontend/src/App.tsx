import {BrowserRouter , Routes , Route} from "react-router";
import "./index.css";
import { Signup } from "./screens/signup";
import { Signin } from "./screens/signin";
import { LandingPage } from "./screens/landingPage";
import { Problem } from "./screens/problem";
;
export function App() {
  return(
         <BrowserRouter>
            <Routes>
              <Route path="/signup" element={<Signup></Signup>}></Route>
              <Route path="/signin" element={<Signin></Signin>}></Route>
              <Route path="/landingPage" element={<LandingPage></LandingPage>}></Route>
              <Route path="/problem/:problemId" element={<Problem></Problem>}></Route>
              </Routes>
                </BrowserRouter>
  )
}

export default App;
