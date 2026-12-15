package main
import ("net/http/httptest"; "testing")
func TestHealth(t *testing.T) {
    mux := http.NewServeMux()
    mux.HandleFunc("GET /health", func(w http.ResponseWriter, r *http.Request) { w.WriteHeader(200) })
    recorder := httptest.NewRecorder(); mux.ServeHTTP(recorder, httptest.NewRequest("GET","/health",nil))
    if recorder.Code != 200 { t.Fatalf("got %d", recorder.Code) }
}
