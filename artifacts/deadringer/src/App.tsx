import { Switch, Route, Router as WouterRouter } from "wouter";
import { ConversationProvider } from "@elevenlabs/react";
import Landing from "@/pages/Landing";
import Chat from "@/pages/Chat";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/chat/:figure" component={Chat} />
      <Route>
        <div
          className="min-h-screen flex items-center justify-center"
          style={{ background: "#080808" }}
        >
          <div className="text-center">
            <h1
              className="text-4xl font-bold mb-4"
              style={{ color: "#c9a84c", fontFamily: "'Cinzel', serif" }}
            >
              404
            </h1>
            <p style={{ color: "#8a6e2f" }}>This page does not exist in the beyond.</p>
            <a
              href="/"
              className="block mt-6 text-sm tracking-widest"
              style={{ color: "#c9a84c" }}
            >
              ← RETURN
            </a>
          </div>
        </div>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <ConversationProvider>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Router />
      </WouterRouter>
    </ConversationProvider>
  );
}

export default App;
