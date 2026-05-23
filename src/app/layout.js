import "./globals.css";
import Providers from "@/context/Providers";
import { EnterpriseLayout } from "@/components/layout/EnterpriseLayout";

export const metadata = {
  title: "Enterprise HRMS",
  description: "Next-gen Employee Self Service Portal",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Providers>
          <EnterpriseLayout>
            {children}
          </EnterpriseLayout>
        </Providers>
      </body>
    </html>
  );
}
