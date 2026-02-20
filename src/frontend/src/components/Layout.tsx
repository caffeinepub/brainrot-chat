import { Outlet } from '@tanstack/react-router';

export default function Layout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-background relative overflow-hidden">
      <div 
        className="absolute inset-0 opacity-5 bg-repeat"
        style={{
          backgroundImage: 'url(/assets/generated/background.dim_1920x1080.png)',
          backgroundSize: '400px 400px',
        }}
      />
      <div className="relative z-10">
        <Outlet />
      </div>
    </div>
  );
}
