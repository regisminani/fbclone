import "@/styles/globals.css";
import { SessionProvider } from "next-auth/react";

function App({ Component, pageProps }) {
  return (
    <SessionProvider session={pageProps.session}>
      {" "}
      {/* session provider from nextauth */}
      <Component {...pageProps} />
    </SessionProvider>
  );
}
export default App;
