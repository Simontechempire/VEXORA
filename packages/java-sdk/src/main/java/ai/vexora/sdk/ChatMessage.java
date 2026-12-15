package ai.vexora.sdk;
public record ChatMessage(String role,String content) {
 public ChatMessage { if(!java.util.Set.of("system","user","assistant").contains(role)||content==null||content.isBlank()) throw new IllegalArgumentException("Invalid chat message"); }
}
