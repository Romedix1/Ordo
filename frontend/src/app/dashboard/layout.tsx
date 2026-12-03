export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex justify-center flex-1 p-4 sm:p-8">{children}</div>
  );
}
