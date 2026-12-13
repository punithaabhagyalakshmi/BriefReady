import { RouterProvider } from "react-router";
import { WorkflowProvider } from "../context/WorkflowContext";
import { router } from "./routes";

export default function App() {
  return (
    <WorkflowProvider>
      <RouterProvider router={router} />
    </WorkflowProvider>
  );
}
