import { GraphBrowsePage } from "@/pages/GraphBrowsePage";
import { HomePage } from "@/pages/HomePage";
import { IngestPage } from "@/pages/IngestPage";
import { LearningPage } from "@/pages/LearningPage";
import { QuizVerifyPage } from "@/pages/QuizVerifyPage";
import { SentenceVerifyPage } from "@/pages/SentenceVerifyPage";
import type { RouteObject } from "react-router-dom";

export const appRoutes: RouteObject[] = [
  { path: "/", element: <HomePage /> },
  { path: "/ingest", element: <IngestPage /> },
  { path: "/learn", element: <LearningPage /> },
  { path: "/verify/sentence", element: <SentenceVerifyPage /> },
  { path: "/verify/quiz", element: <QuizVerifyPage /> },
  { path: "/graph", element: <GraphBrowsePage /> },
];
