import { useState, useEffect } from "react";
import { Users } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const VisitorCounter = () => {
  const [visitorCount, setVisitorCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const trackVisitor = async () => {
      try {
        const sessionId =
          sessionStorage.getItem("visitor_session") ||
          `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

        if (!sessionStorage.getItem("visitor_session")) {
          sessionStorage.setItem("visitor_session", sessionId);

          await supabase.from("visitors").insert({
            session_id: sessionId,
            page_url: window.location.pathname,
            visited_at: new Date().toISOString(),
          });
        }

        const { count, error: countError } = await supabase
          .from("visitors")
          .select("*", { count: "exact", head: true });

        if (countError) {
          const fallbackCount = parseInt(
            localStorage.getItem("fallback_visitor_count") || "0"
          );
          setVisitorCount(fallbackCount);
        } else {
          setVisitorCount(count || 0);
          localStorage.setItem(
            "fallback_visitor_count",
            (count || 0).toString()
          );
        }
      } catch (error) {
        console.error("Error in visitor tracking:", error);
        const fallbackCount = parseInt(
          localStorage.getItem("fallback_visitor_count") || "0"
        );
        setVisitorCount(fallbackCount);
      } finally {
        setIsLoading(false);
      }
    };

    trackVisitor();
  }, []);

  return (
    <div className="fixed top-4 right-4 z-50 rounded-xl border border-border/50 bg-card/80 px-3 py-2 backdrop-blur-sm">
      <div className="flex items-center gap-2 text-xs sm:text-sm">
        <Users className="h-4 w-4 text-primary" />
        <span>
          {isLoading ? (
            <span className="text-muted-foreground">Loading...</span>
          ) : (
            <>
              <span className="font-bold text-primary">
                {visitorCount.toLocaleString()}
              </span>
              <span className="ml-1 text-muted-foreground">page views</span>
            </>
          )}
        </span>
      </div>
    </div>
  );
};
