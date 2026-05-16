import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { ConfigProvider } from "antd";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import App from "./App";

function renderApp() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <ConfigProvider>
        <MemoryRouter initialEntries={["/"]}>
          <App />
        </MemoryRouter>
      </ConfigProvider>
    </QueryClientProvider>,
  );
}

describe("App", () => {
  it("renders home navigation", () => {
    renderApp();
    expect(screen.getAllByText("首页").length).toBeGreaterThan(0);
    expect(screen.getByText("Knowlix")).toBeInTheDocument();
  });
});
