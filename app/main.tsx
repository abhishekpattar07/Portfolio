import { createRoot } from "react-dom/client";
import "./globals.css";
import "./robot.css";
import "./studio.css";
import Portfolio from "./page";

createRoot(document.getElementById("root")!).render(<Portfolio />);
