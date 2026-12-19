// Нов екземпляр при всяка навигация: страницата се появява плавно.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
