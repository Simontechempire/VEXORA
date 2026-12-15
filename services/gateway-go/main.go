package main
import ("encoding/json"; "log"; "net/http"; "os")
func main() {
    mux := http.NewServeMux()
    mux.HandleFunc("GET /health", func(w http.ResponseWriter, r *http.Request) {
        w.Header().Set("Content-Type", "application/json")
        _ = json.NewEncoder(w).Encode(map[string]string{"status":"ok","service":"vexora-go-gateway"})
    })
    port := os.Getenv("PORT"); if port == "" { port = "8200" }
    log.Fatal(http.ListenAndServe(":"+port, mux))
}
