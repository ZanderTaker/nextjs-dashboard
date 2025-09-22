
import LoginForm from "../ui/login-form"; 
export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
      <div><LoginForm/></div>
    </html>
  );
}
