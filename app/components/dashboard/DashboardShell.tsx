// Lokasi file: app/components/dashboard/DashboardShell.tsx
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getServerSession } from "@/app/lib/getServerSession";
import { siteConfig } from "@/app/data/siteConfig";
import LogoutButton from "./LogoutButton";

interface DashboardShellProps {
  expectedRole: string;
  title: string;
  subtitle: string;
  children?: React.ReactNode;
}

async function AuthenticatedContent({
  expectedRole,
  title,
  subtitle,
  children,
}: DashboardShellProps) {
  const session = await getServerSession();

  if (!session) {
    redirect("/?login=1");
  }

  if (session.wajib_ganti_sandi) {
    redirect("/?forceChangePassword=1");
  }

  if (session.role !== expectedRole) {
    redirect(`/dashboard/${session.role}`);
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFF]">
      {/* Topbar Dashboard */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={siteConfig.logoPath}
              alt={`Logo ${siteConfig.brandName}`}
              className="w-9 h-9 object-contain"
            />
            <div>
              <span className="font-heading font-bold text-base sm:text-lg text-navy block leading-tight">
                {siteConfig.brandName}
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-gold">
                Portal {session.role}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-navy leading-tight">
                {session.nama_lengkap}
              </p>
              <p className="text-[11px] text-slate-500 uppercase">
                Role: {session.role}
              </p>
            </div>
            <LogoutButton />
          </div>
        </div>
      </header>

      {/* Konten Utama */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="bg-navy text-white rounded-3xl p-6 sm:p-8 shadow-sm">
          <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-gold text-xs font-bold uppercase tracking-wider mb-2">
            Dashboard {session.role}
          </span>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold">
            {title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 mt-1.5 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        </div>

        {children}
      </main>
    </div>
  );
}

export default function DashboardShell(props: DashboardShellProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#F8FAFF] text-sm font-medium text-navy">
          Memuat ruang kerja Lentera Bimbel...
        </div>
      }
    >
      <AuthenticatedContent {...props} />
    </Suspense>
  );
}