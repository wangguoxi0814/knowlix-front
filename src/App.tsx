import { AppLayout } from "@/components/AppLayout";
import { appRoutes } from "@/routes";
import { useRoutes } from "react-router-dom";

export default function App() {
  const element = useRoutes(appRoutes);
  return <AppLayout>{element}</AppLayout>;
}
