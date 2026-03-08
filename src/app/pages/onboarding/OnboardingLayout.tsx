import { Outlet } from "react-router";

export default function OnboardingLayout() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Outlet />
    </div>
  );
}
