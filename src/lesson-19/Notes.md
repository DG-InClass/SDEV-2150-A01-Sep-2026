# Nested `<Outlet />` Slots

![alt text](image.png)

```jsx
// --- Router Configuration ---
const router = createBrowserRouter([
  {
    path: "/",
    // The function RootLayout() will have an <Outlet /> for its children
    element: <RootLayout />,
    errorElement: <NotFound />,
    children: [
      {
        path: "dashboard",
        // The function DashboardLayout() will have an <Outlet /> for its children
        element: <DashboardLayout />,
        children: [
          { index: true, element: <DashboardHome /> }, // /dashboard
          { path: "settings", element: <DashboardSettings /> }, // /dashboard/settings
        ],
      },
    ],
  },
]);
```