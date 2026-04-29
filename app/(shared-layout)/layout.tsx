export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <h1 className="bg-blue-400">My App</h1>
      {children}
    </div>
  );
}
